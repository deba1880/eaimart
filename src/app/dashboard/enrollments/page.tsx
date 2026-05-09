import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function AdminEnrollmentsPage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!["ADMIN", "MANAGER"].includes(role ?? "")) redirect("/dashboard");

  const [enrollments, paidStats] = await Promise.all([
    prisma.enrollment.findMany({
      include: { course: { select: { title: true, category: { select: { name: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.enrollment.aggregate({
      _count: { _all: true },
      _sum: { amount: true },
      where: { paymentStatus: "paid" },
    }),
  ]);

  const paidCount = paidStats._count._all;
  const totalRevenue = paidStats._sum.amount ?? 0;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Enrollments</h1>
        <div className="flex gap-6 mt-3">
          <div className="text-sm"><span className="text-white/40">Total: </span><span className="text-white font-semibold">{enrollments.length}</span></div>
          <div className="text-sm"><span className="text-white/40">Paid: </span><span className="text-emerald-400 font-semibold">{paidCount}</span></div>
          <div className="text-sm"><span className="text-white/40">Revenue: </span><span className="text-brand-500 font-semibold">₹{totalRevenue.toLocaleString("en-IN")}</span></div>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left px-5 py-3.5 text-white/40 font-medium">Course</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden md:table-cell">Amount</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium">Status</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden lg:table-cell">Razorpay ID</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden lg:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e) => (
              <tr key={e.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                <td className="px-5 py-4">
                  <p className="text-white font-medium">{e.course.title}</p>
                  <p className="text-white/30 text-xs mt-0.5">{e.course.category.name}</p>
                </td>
                <td className="px-5 py-4 text-white/60 hidden md:table-cell">₹{e.amount.toLocaleString("en-IN")}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                    e.paymentStatus === "paid" ? "bg-emerald-500/15 text-emerald-400" :
                    e.paymentStatus === "failed" ? "bg-rose-500/15 text-rose-400" :
                    "bg-amber-500/15 text-amber-400"
                  }`}>
                    {e.paymentStatus}
                  </span>
                </td>
                <td className="px-5 py-4 text-white/30 text-xs font-mono hidden lg:table-cell">{e.razorpayPaymentId ?? "—"}</td>
                <td className="px-5 py-4 text-white/30 text-xs hidden lg:table-cell">
                  {new Date(e.createdAt).toLocaleDateString("en-IN")}
                </td>
              </tr>
            ))}
            {enrollments.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-12 text-center text-white/25">No enrollments yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

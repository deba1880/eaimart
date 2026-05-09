"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, CheckCircle, Clock, XCircle, Loader2, GraduationCap, PlayCircle, Receipt } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { formatPrice } from "@/lib/utils";
import type { Course, CourseCategory } from "@prisma/client";

type EnrollmentWithCourse = {
  id: string;
  courseId: string;
  paymentStatus: string;
  amount: number;
  createdAt: string;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  course: Course & { category: CourseCategory };
};

const statusConfig: Record<string, { label: string; icon: typeof CheckCircle; cls: string }> = {
  paid:    { label: "Enrolled",   icon: CheckCircle, cls: "text-emerald-400 bg-emerald-400/10" },
  pending: { label: "Pending",    icon: Clock,        cls: "text-amber-400 bg-amber-400/10" },
  failed:  { label: "Failed",     icon: XCircle,      cls: "text-rose-400 bg-rose-400/10" },
};

export default function MyOrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<EnrollmentWithCourse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    const res = await fetch("/api/my-orders");
    if (res.ok) setOrders(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/my-orders");
      return;
    }
    if (status === "authenticated") fetchOrders();
  }, [status, router, fetchOrders]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <Loader2 size={32} className="text-brand-500 animate-spin" />
      </div>
    );
  }

  const enrolled = orders.filter((o) => o.paymentStatus === "paid");
  const other = orders.filter((o) => o.paymentStatus !== "paid");

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black text-white mb-2">My Orders</h1>
          <p className="text-white/40 text-sm mb-8">
            Welcome back, <span className="text-white/60">{session?.user?.name}</span> · {orders.length} order{orders.length !== 1 ? "s" : ""}
          </p>

          {orders.length === 0 ? (
            <div className="glass rounded-2xl p-16 text-center">
              <GraduationCap size={48} className="text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-lg">No orders yet</p>
              <Link href="/courses"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-brand-gradient text-white font-semibold rounded-xl text-sm shadow-glow-sm hover:shadow-glow-md transition-all">
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Enrolled courses */}
              {enrolled.length > 0 && (
                <section>
                  <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
                    My Courses ({enrolled.length})
                  </h2>
                  <div className="space-y-3">
                    {enrolled.map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                  </div>
                </section>
              )}

              {/* Other orders */}
              {other.length > 0 && (
                <section>
                  <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
                    Other Orders ({other.length})
                  </h2>
                  <div className="space-y-3">
                    {other.map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function OrderCard({ order }: { order: EnrollmentWithCourse }) {
  const cfg = statusConfig[order.paymentStatus] ?? statusConfig.pending;
  const StatusIcon = cfg.icon;
  const isPaid = order.paymentStatus === "paid";

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="relative w-24 aspect-video rounded-xl overflow-hidden shrink-0 bg-dark-600">
          {order.course.thumbnail ? (
            <Image src={order.course.thumbnail} alt={order.course.title} fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-brand-gradient opacity-20 flex items-center justify-center">
              <BookOpen size={18} className="text-white/30" />
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <Link href={`/courses/${order.course.category.slug}/${order.course.slug}`}
            className="text-white font-semibold text-sm hover:text-brand-500 transition-colors line-clamp-1">
            {order.course.title}
          </Link>
          <p className="text-white/40 text-xs mt-0.5">
            {order.course.category.name} · {order.course.level}
          </p>
          <p className="text-white/30 text-xs mt-2">
            Ordered {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </p>
          {order.razorpayOrderId && isPaid && (
            <p className="text-white/20 text-xs mt-0.5 font-mono flex items-center gap-1">
              <Receipt size={10} /> {order.razorpayOrderId}
            </p>
          )}
        </div>

        {/* Amount + status */}
        <div className="flex flex-col items-end justify-between shrink-0">
          <p className="text-white font-bold">{formatPrice(order.amount)}</p>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${cfg.cls}`}>
            <StatusIcon size={11} />
            {cfg.label}
          </span>
        </div>
      </div>

      {/* Start Learning CTA */}
      {isPaid && (
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            {order.course.duration} · {order.course.language}
          </p>
          <Link href={`/learn/${order.courseId}`}>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient text-white font-semibold rounded-xl text-xs shadow-glow-sm hover:shadow-glow-md transition-all">
              <PlayCircle size={14} />
              Start Learning
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}

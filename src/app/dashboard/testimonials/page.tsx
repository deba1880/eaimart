import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import StarRating from "@/components/ui/StarRating";
import TestimonialActions from "@/components/dashboard/TestimonialActions";
import Link from "next/link";

export default async function AdminTestimonialsPage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!["ADMIN", "MANAGER"].includes(role ?? "")) redirect("/dashboard");

  const testimonials = await prisma.testimonial.findMany({
    include: { course: { select: { title: true } } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Testimonials</h1>
          <p className="text-white/40 text-sm mt-1">{testimonials.length} total</p>
        </div>
        <TestimonialActions mode="add" />
      </div>

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-white text-sm">{t.name}</span>
                  <span className="text-white/40 text-xs">{t.role}{t.company ? ` · ${t.company}` : ""}</span>
                  <StarRating rating={t.rating} />
                  {t.featured && <span className="text-xs bg-brand-500/15 text-brand-300 px-2 py-0.5 rounded-full">Featured</span>}
                  {t.course && <span className="text-xs text-white/30">Course: {t.course.title}</span>}
                </div>
                <p className="text-white/50 text-sm mt-2 line-clamp-2">{t.content}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <TestimonialActions mode="edit" testimonial={t} />
                {role === "ADMIN" && <TestimonialActions mode="delete" testimonialId={t.id} />}
              </div>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <div className="glass rounded-2xl p-12 text-center text-white/25">No testimonials yet.</div>
        )}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import StarRating from "@/components/ui/StarRating";
import GlassCard from "@/components/ui/GlassCard";
import type { Testimonial } from "@prisma/client";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const fallback = [
  { id: "1", name: "Priya Sharma", role: "Full-Stack Developer", company: "Infosys", rating: 5, content: "The React & Next.js course transformed my career. I went from zero to landing a ₹18 LPA role in 6 months. The projects are industry-relevant and the instructor is incredibly knowledgeable.", courseId: null, avatar: null, featured: true, createdAt: new Date() },
  { id: "2", name: "Rahul Mehta", role: "Digital Marketing Lead", company: "Myntra", rating: 5, content: "Best digital marketing course I've taken. The SEO and analytics modules alone helped me double our organic traffic in 3 months. Highly recommended!", courseId: null, avatar: null, featured: true, createdAt: new Date() },
  { id: "3", name: "Anjali Verma", role: "Mechanical Engineer", company: "Tata Motors", rating: 5, content: "The CAD/CAM course is exceptional. Real-world manufacturing projects, detailed theory, and a fantastic instructor. Got promoted within 2 months!", courseId: null, avatar: null, featured: true, createdAt: new Date() },
  { id: "4", name: "Kiran Patel", role: "Business Analyst", company: "Deloitte", rating: 5, content: "The business analytics and strategy courses gave me frameworks I use daily at work. Concise, practical, and worth every rupee.", courseId: null, avatar: null, featured: true, createdAt: new Date() },
  { id: "5", name: "Suresh Nair", role: "Electrical Engineer", company: "BHEL", rating: 5, content: "The PLC and power systems courses are on par with expensive university programs. The hands-on simulation exercises are outstanding.", courseId: null, avatar: null, featured: true, createdAt: new Date() },
  { id: "6", name: "Deepika Roy", role: "Product Manager", company: "Flipkart", rating: 5, content: "The product management and growth marketing courses fast-tracked my PM journey. The case studies are from actual Indian startups — truly relevant.", courseId: null, avatar: null, featured: true, createdAt: new Date() },
];

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const items = testimonials.length > 0 ? testimonials : fallback;
  const initials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase();
  const gradients = ["from-indigo-500 to-purple-500", "from-rose-500 to-pink-500", "from-emerald-500 to-teal-500", "from-amber-500 to-orange-500", "from-cyan-500 to-blue-500", "from-purple-500 to-indigo-500"];

  return (
    <section className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Success Stories"
            title="What Our Learners Say"
            subtitle="50,000+ students have transformed their careers. Here are some of their stories."
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
            >
              <GlassCard className="p-6 h-full flex flex-col hover:border-brand-500/20 transition-all duration-300">
                <Quote size={20} className="text-brand-500/50 mb-4 shrink-0" />
                <p className="text-white/60 text-sm leading-relaxed flex-1 line-clamp-3">&ldquo;{t.content}&rdquo;</p>
                <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                    {initials(t.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{t.name}</p>
                    <p className="text-white/40 text-xs truncate">{t.role}{t.company ? ` · ${t.company}` : ""}</p>
                  </div>
                  <div className="ml-auto shrink-0">
                    <StarRating rating={t.rating} />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

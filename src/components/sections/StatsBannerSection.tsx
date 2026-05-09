"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, GraduationCap, TrendingUp } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: Users, label: "Students Enrolled", value: 50000, suffix: "+", color: "text-brand-500" },
  { icon: BookOpen, label: "Courses Available", value: 228, suffix: "+", color: "text-brand-purple" },
  { icon: GraduationCap, label: "Expert Instructors", value: 45, suffix: "+", color: "text-brand-cyan" },
  { icon: TrendingUp, label: "Completion Rate", value: 87, suffix: "%", color: "text-amber-400" },
];

export default function StatsBannerSection() {
  return (
    <section className="py-20 bg-dark-900 relative overflow-hidden">
      {/* Gradient band */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-600/10 via-brand-purple/5 to-brand-cyan/10" />
      <div className="absolute inset-0 bg-glow-brand opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, label, value, suffix, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="text-center"
            >
              <Icon size={24} className={`${color} mx-auto mb-3`} />
              <p className={`text-4xl md:text-5xl font-black ${color}`}>
                <AnimatedCounter to={value} suffix={suffix} />
              </p>
              <p className="text-white/50 text-sm mt-2 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

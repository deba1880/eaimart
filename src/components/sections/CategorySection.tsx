"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Monitor, TrendingUp, Briefcase, Settings, Zap, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

interface CategoryCard {
  name: string;
  slug: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  glow: string;
  description: string;
  count: number;
}

const categories: CategoryCard[] = [
  {
    name: "Technology",
    slug: "technology",
    icon: Monitor,
    color: "text-indigo-300",
    bg: "from-indigo-600/20 to-purple-600/10",
    glow: "hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]",
    description: "Web Dev, AI/ML, Cloud, DevOps, Cybersecurity",
    count: 68,
  },
  {
    name: "Marketing",
    slug: "marketing",
    icon: TrendingUp,
    color: "text-rose-300",
    bg: "from-rose-600/20 to-pink-600/10",
    glow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.25)]",
    description: "Digital Marketing, SEO, Social Media, Analytics",
    count: 42,
  },
  {
    name: "Business",
    slug: "business",
    icon: Briefcase,
    color: "text-amber-300",
    bg: "from-amber-600/20 to-orange-600/10",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.25)]",
    description: "MBA Concepts, Finance, Strategy, Leadership",
    count: 55,
  },
  {
    name: "Mechanical",
    slug: "mechanical",
    icon: Settings,
    color: "text-emerald-300",
    bg: "from-emerald-600/20 to-teal-600/10",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]",
    description: "CAD/CAM, Manufacturing, Thermodynamics, Robotics",
    count: 34,
  },
  {
    name: "Electrical",
    slug: "electrical",
    icon: Zap,
    color: "text-cyan-300",
    bg: "from-cyan-600/20 to-blue-600/10",
    glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]",
    description: "Circuit Design, Power Systems, PLC, IoT",
    count: 29,
  },
];

export default function CategorySection() {
  return (
    <section className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Learning Domains"
            title="Find Your Path"
            subtitle="Five high-demand domains. Hundreds of expertly crafted courses. One platform to rule your career."
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map(({ name, slug, icon: Icon, color, bg, glow, description, count }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
            >
              <Link href={`/courses?category=${slug}`}>
                <div
                  className={`group relative glass rounded-2xl p-6 h-full flex flex-col transition-all duration-300 cursor-pointer hover:border-white/15 hover:-translate-y-1 ${glow}`}
                >
                  {/* Gradient bg */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${bg} mb-4 border border-white/10`}>
                      <Icon size={22} className={color} />
                    </div>

                    <h3 className="font-bold text-white text-base">{name}</h3>
                    <p className="text-white/40 text-xs mt-1.5 leading-relaxed">{description}</p>

                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <span className="text-xs text-white/30">{count} courses</span>
                      <ArrowRight size={14} className="text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

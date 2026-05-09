"use client";

import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { TrendingUp, DollarSign, Briefcase, Globe } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";

const marketData = [
  { year: "2020", value: 107 },
  { year: "2021", value: 145 },
  { year: "2022", value: 197 },
  { year: "2023", value: 254 },
  { year: "2024", value: 325 },
  { year: "2025", value: 400 },
  { year: "2026", value: 487 },
  { year: "2027", value: 570 },
  { year: "2028", value: 648 },
];

const tickerItems = [
  "💼 Business Skills demand +34% YoY",
  "⚡ Electrical Engineering salaries up 28%",
  "📈 Digital Marketing roles up 47%",
  "🔧 Mechanical CAD specialists in high demand",
  "💻 Tech courses most enrolled globally",
  "🎓 87% of learners report salary growth",
  "🌏 India's EdTech market projected ₹8.8T by 2028",
];

const stats = [
  { icon: Globe, label: "Global EdTech Market", value: 648, suffix: "B", prefix: "$", color: "text-brand-500", desc: "By 2028 (USD Billions)" },
  { icon: TrendingUp, label: "Annual Growth Rate", value: 14, suffix: "%", prefix: "", color: "text-emerald-400", desc: "CAGR 2023-2028" },
  { icon: DollarSign, label: "India EdTech Market", value: 8.8, suffix: "T", prefix: "₹", color: "text-amber-400", desc: "By 2028 (INR Trillion)", decimals: 1 },
  { icon: Briefcase, label: "Job Demand Increase", value: 47, suffix: "%", prefix: "+", color: "text-brand-purple", desc: "For digital skill roles" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-4 py-3 rounded-xl text-sm">
        <p className="text-white/50">{label}</p>
        <p className="text-brand-500 font-bold text-base">${payload[0].value}B</p>
      </div>
    );
  }
  return null;
};

export default function MarketAnalysisSection() {
  const tickerContent = [...tickerItems, ...tickerItems];

  return (
    <section id="market" className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Market Intelligence"
            title="Why Upskill Now?"
            subtitle="The global e-learning market is exploding. Companies are paying premiums for skilled professionals. The question isn't whether to upskill — it's how fast."
          />
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <GlassCard className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-semibold">Global E-Learning Market Size</h3>
                <p className="text-white/40 text-sm mt-0.5">USD Billions, 2020–2028 Projection</p>
              </div>
              <span className="flex items-center gap-1.5 text-emerald-400 text-sm font-semibold glass px-3 py-1.5 rounded-full">
                <TrendingUp size={13} /> +14% CAGR
              </span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={marketData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}B`} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#colorValue)"
                  dot={{ fill: "#6366f1", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#a855f7", strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Stats grid */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, label, value, suffix, prefix, color, desc, decimals }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <GlassCard className="p-5 hover:border-brand-500/20 transition-all">
                <Icon size={20} className={`${color} mb-3`} />
                <p className={`text-3xl font-black ${color}`}>
                  <AnimatedCounter to={value} prefix={prefix} suffix={suffix} decimals={decimals} />
                </p>
                <p className="text-white font-semibold text-sm mt-1">{label}</p>
                <p className="text-white/35 text-xs mt-0.5">{desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Ticker */}
        <div className="mt-8 overflow-hidden py-3 glass rounded-full">
          <div className="flex animate-ticker whitespace-nowrap">
            {tickerContent.map((item, i) => (
              <span key={i} className="text-sm text-white/50 mx-6 shrink-0">
                {item}
                <span className="mx-6 text-white/20">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

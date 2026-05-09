"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Users, BookOpen, Star, Zap } from "lucide-react";
import Button from "@/components/ui/Button";

const floatingStats = [
  { icon: Users, label: "50K+ Students", color: "text-brand-500" },
  { icon: BookOpen, label: "200+ Courses", color: "text-brand-purple" },
  { icon: Star, label: "4.9★ Rating", color: "text-amber-400" },
  { icon: Zap, label: "Live Projects", color: "text-brand-cyan" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute inset-0 bg-hero-gradient" />
        {/* Orbs */}
        <motion.div
          className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "rgba(99,102,241,0.12)" }}
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "rgba(168,85,247,0.1)" }}
          animate={{ scale: [1, 1.3, 1], x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 right-10 w-64 h-64 rounded-full blur-3xl"
          style={{ background: "rgba(6,182,212,0.07)" }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-white/70 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse-slow" />
            India&apos;s #1 Professional Upskilling Platform
            <ArrowRight size={14} className="text-brand-500" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05]"
          >
            <span className="text-white">Master</span>{" "}
            <span className="gradient-text">Tomorrow&apos;s</span>
            <br />
            <span className="text-white">Skills </span>
            <span className="text-white/60">Today</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mx-auto"
          >
            Expert-led courses in Technology, Marketing, Business, Mechanical & Electrical engineering. Learn from real practitioners. Build real projects.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/courses">
              <Button size="lg" className="group">
                Explore All Courses
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <button className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group">
              <span className="w-11 h-11 rounded-full glass glass-hover flex items-center justify-center">
                <Play size={16} className="text-brand-500 ml-0.5" />
              </span>
              <span className="text-sm font-medium">Watch Free Preview</span>
            </button>
          </motion.div>

          {/* Floating stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-3"
          >
            {floatingStats.map(({ icon: Icon, label, color }, i) => (
              <motion.div
                key={label}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                className="glass px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <Icon size={15} className={color} />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
          <span className="text-xs text-white/25 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}

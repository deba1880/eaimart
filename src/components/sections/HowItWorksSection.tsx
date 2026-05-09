"use client";

import { motion } from "framer-motion";
import { Search, CreditCard, BookOpen, Award } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Browse & Discover",
    description: "Explore 200+ courses across 5 domains. Filter by skill level, duration, and price.",
    color: "text-brand-500",
    bg: "from-indigo-600/20 to-purple-600/10",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Enroll Instantly",
    description: "Secure checkout via Razorpay. UPI, cards, netbanking — pay your way.",
    color: "text-brand-purple",
    bg: "from-purple-600/20 to-pink-600/10",
  },
  {
    step: "03",
    icon: BookOpen,
    title: "Learn at Your Pace",
    description: "Access video lectures, projects, and resources on any device, anytime.",
    color: "text-brand-cyan",
    bg: "from-cyan-600/20 to-blue-600/10",
  },
  {
    step: "04",
    icon: Award,
    title: "Get Certified",
    description: "Earn industry-recognized certificates. Showcase on LinkedIn and your resume.",
    color: "text-amber-400",
    bg: "from-amber-600/20 to-orange-600/10",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Simple Process"
            title="How It Works"
            subtitle="From curiosity to certified expert in 4 simple steps."
          />
        </motion.div>

        <div className="mt-16 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px">
            <div className="mx-auto max-w-4xl h-full bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ step, icon: Icon, title, description, color, bg }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="relative text-center group"
              >
                {/* Step number */}
                <div className="text-xs font-bold tracking-widest text-white/20 mb-4">{step}</div>

                {/* Icon circle */}
                <div className="relative inline-flex">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${bg} border border-white/10 flex items-center justify-center mx-auto transition-transform duration-300 group-hover:-translate-y-1`}>
                    <Icon size={26} className={color} />
                  </div>
                  {/* Connector dot */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-2 h-2 rounded-full bg-brand-500/50 -translate-y-1/2" />
                  )}
                </div>

                <h3 className="mt-5 font-bold text-white text-base">{title}</h3>
                <p className="mt-2 text-sm text-white/40 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

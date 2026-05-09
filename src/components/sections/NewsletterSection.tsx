"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-dark-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 md:p-12 relative overflow-hidden text-center" glow>
            {/* BG orb */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-brand-purple/5 rounded-2xl" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mx-auto mb-6">
                <Mail size={22} className="text-white" />
              </div>

              <h2 className="text-2xl md:text-3xl font-black text-white">
                Stay Ahead of the Curve
              </h2>
              <p className="mt-3 text-white/50 max-w-lg mx-auto text-sm leading-relaxed">
                Get weekly insights on in-demand skills, course launches, and exclusive early-bird offers. No spam — ever.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 flex items-center justify-center gap-2 text-emerald-400"
                >
                  <CheckCircle size={20} />
                  <span className="font-semibold">You&apos;re in! Watch your inbox.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  />
                  <Button type="submit" loading={loading} className="shrink-0 group">
                    Subscribe
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </form>
              )}

              <p className="mt-4 text-xs text-white/25">
                Join 12,000+ professionals already subscribed.
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

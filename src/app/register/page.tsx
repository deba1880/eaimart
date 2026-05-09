"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, GraduationCap } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", email: "", username: "", mobile: "", password: "", confirm: "",
  });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name, email: form.email, username: form.username,
        mobile: form.mobile, password: form.password,
      }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/login?registered=1");
    } else {
      const data = await res.json();
      setError(data.error ?? "Registration failed");
    }
  }

  const inputCls = "w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500 transition-colors";
  const labelCls = "block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider";

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-gradient shadow-glow-md mb-4">
            <GraduationCap size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">Create your account</h1>
          <p className="text-white/40 text-sm mt-1">Join eAI Academy and start learning</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">{error}</div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Full Name *</label>
              <input className={inputCls} value={form.name} onChange={set("name")} placeholder="John Doe" required />
            </div>
            <div>
              <label className={labelCls}>Username *</label>
              <input className={inputCls} value={form.username} onChange={set("username")} placeholder="johndoe" required
                pattern="[a-zA-Z0-9_]{3,20}" title="3–20 chars, letters/numbers/underscore" />
            </div>
          </div>

          <div>
            <label className={labelCls}>Email Address *</label>
            <input type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="john@example.com" required />
          </div>

          <div>
            <label className={labelCls}>Mobile Number *</label>
            <div className="flex">
              <span className="flex items-center px-3.5 bg-white/5 border border-r-0 border-white/10 rounded-l-xl text-white/40 text-sm">+91</span>
              <input
                type="tel" className={`${inputCls} rounded-l-none`} value={form.mobile} onChange={set("mobile")}
                placeholder="9876543210" required pattern="\d{10}" title="10-digit mobile number"
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Password *</label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"} className={`${inputCls} pr-10`}
                value={form.password} onChange={set("password")} placeholder="Min. 6 characters" required minLength={6}
              />
              <button type="button" onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div>
            <label className={labelCls}>Confirm Password *</label>
            <input
              type={showPwd ? "text" : "password"} className={inputCls}
              value={form.confirm} onChange={set("confirm")} placeholder="Re-enter password" required
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full py-3 bg-brand-gradient text-white font-bold rounded-xl text-sm shadow-glow-sm hover:shadow-glow-md transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {loading ? "Creating account…" : "Create Account"}
          </button>

          <p className="text-center text-sm text-white/40">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-500 hover:text-brand-400 font-semibold">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

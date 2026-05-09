"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Testimonial } from "@prisma/client";

type Mode = "add" | "edit" | "delete";

interface Props {
  mode: Mode;
  testimonial?: Testimonial;
  testimonialId?: string;
}

export default function TestimonialActions({ mode, testimonial, testimonialId }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [form, setForm] = useState({
    name: testimonial?.name ?? "",
    role: testimonial?.role ?? "",
    company: testimonial?.company ?? "",
    content: testimonial?.content ?? "",
    rating: testimonial?.rating ?? 5,
    featured: testimonial?.featured ?? false,
  });

  const inputCls = "w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-brand-500 transition-colors";

  if (mode === "delete") {
    const handleDelete = async () => {
      if (!confirm("Delete this testimonial?")) return;
      setLoading(true);
      await fetch(`/api/testimonials/${testimonialId}`, { method: "DELETE" });
      setLoading(false);
      router.refresh();
    };
    return (
      <button onClick={handleDelete} disabled={loading} className="p-1.5 rounded-lg text-white/20 hover:text-rose-400 hover:bg-rose-500/10 transition-all">
        <Trash2 size={15} />
      </button>
    );
  }

  const handleSave = async () => {
    setLoading(true);
    const url = mode === "edit" ? `/api/testimonials/${testimonial!.id}` : "/api/testimonials";
    await fetch(url, {
      method: mode === "edit" ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setOpen(false);
    router.refresh();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={mode === "add"
          ? "inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-glow-sm hover:shadow-glow-md transition-shadow"
          : "p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-all"
        }
      >
        {mode === "add" ? <><Plus size={16} /> Add Testimonial</> : <Pencil size={15} />}
      </button>

      {open && (
        <div className="fixed inset-0 bg-dark-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass rounded-2xl p-6 w-full max-w-lg space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-bold">{mode === "add" ? "Add Testimonial" : "Edit Testimonial"}</h2>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all"><X size={16} /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs text-white/40 block mb-1">Name</label><input className={inputCls} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} /></div>
              <div><label className="text-xs text-white/40 block mb-1">Role</label><input className={inputCls} value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} /></div>
              <div><label className="text-xs text-white/40 block mb-1">Company</label><input className={inputCls} value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} /></div>
              <div><label className="text-xs text-white/40 block mb-1">Rating</label>
                <select className={inputCls} value={form.rating} onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
                </select>
              </div>
            </div>
            <div><label className="text-xs text-white/40 block mb-1">Testimonial</label><textarea className={inputCls} rows={4} value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} /></div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="accent-brand-500" />
              <span className="text-sm text-white/50">Feature on homepage</span>
            </label>
            <div className="flex gap-3 pt-2">
              <Button loading={loading} onClick={handleSave}>{mode === "add" ? "Add" : "Save"}</Button>
              <button onClick={() => setOpen(false)} className="text-sm text-white/40 hover:text-white transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

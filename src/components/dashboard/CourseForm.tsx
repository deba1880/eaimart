"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import type { CourseCategory, Course } from "@prisma/client";

interface Props {
  categories: CourseCategory[];
  course?: Course;
}

interface Lesson {
  title: string;
  duration: string;
  free: boolean;
}

interface Section {
  section: string;
  lessons: Lesson[];
}

export default function CourseForm({ categories, course }: Props) {
  const router = useRouter();
  const isEdit = !!course;

  const [form, setForm] = useState({
    title: course?.title ?? "",
    slug: course?.slug ?? "",
    categoryId: course?.categoryId ?? "",
    price: course?.price ?? 0,
    discountPrice: course?.discountPrice ?? "",
    level: course?.level ?? "Beginner",
    duration: course?.duration ?? "",
    language: course?.language ?? "English",
    thumbnail: course?.thumbnail ?? "",
    previewVideo: course?.previewVideo ?? "",
    shortDesc: course?.shortDesc ?? "",
    longDesc: course?.longDesc ?? "",
    instructorName: course?.instructorName ?? "",
    instructorBio: course?.instructorBio ?? "",
    featured: course?.featured ?? false,
    published: course?.published ?? false,
  });

  const [highlights, setHighlights] = useState<string[]>(
    Array.isArray(course?.highlights) ? course.highlights as string[] : [""]
  );
  const [curriculum, setCurriculum] = useState<Section[]>(
    Array.isArray(course?.curriculum)
      ? course.curriculum as unknown as Section[]
      : [{ section: "Introduction", lessons: [{ title: "", duration: "5 min", free: true }] }]
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const body = {
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      highlights,
      curriculum,
    };

    try {
      const url = isEdit ? `/api/courses/${course.id}` : "/api/courses";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to save");
      }

      router.push("/dashboard/courses");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full px-3.5 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-brand-500 transition-colors";
  const labelCls = "block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">{error}</div>
      )}

      {/* Basic info */}
      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-white font-semibold">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Title *</label>
            <input
              className={inputCls}
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm((f) => ({ ...f, title, slug: f.slug || slugify(title) }));
              }}
              required
            />
          </div>
          <div>
            <label className={labelCls}>Slug *</label>
            <input className={inputCls} value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))} required />
          </div>
          <div>
            <label className={labelCls}>Category *</label>
            <select className={inputCls} value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))} required>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Level *</label>
            <select className={inputCls} value={form.level} onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}>
              {["Beginner", "Intermediate", "Advanced"].map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Price (₹) *</label>
            <input type="number" className={inputCls} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} required min="0" />
          </div>
          <div>
            <label className={labelCls}>Discount Price (₹)</label>
            <input type="number" className={inputCls} value={form.discountPrice} onChange={(e) => setForm((f) => ({ ...f, discountPrice: e.target.value }))} min="0" placeholder="Leave blank for no discount" />
          </div>
          <div>
            <label className={labelCls}>Duration</label>
            <input className={inputCls} value={form.duration} onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))} placeholder="e.g. 32 hours" />
          </div>
          <div>
            <label className={labelCls}>Language</label>
            <input className={inputCls} value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))} />
          </div>
        </div>

        <div>
          <label className={labelCls}>Short Description *</label>
          <textarea className={inputCls} rows={2} value={form.shortDesc} onChange={(e) => setForm((f) => ({ ...f, shortDesc: e.target.value }))} required />
        </div>
        <div>
          <label className={labelCls}>Full Description *</label>
          <textarea className={inputCls} rows={6} value={form.longDesc} onChange={(e) => setForm((f) => ({ ...f, longDesc: e.target.value }))} required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Thumbnail URL</label>
            <input className={inputCls} value={form.thumbnail} onChange={(e) => setForm((f) => ({ ...f, thumbnail: e.target.value }))} placeholder="https://..." />
          </div>
          <div>
            <label className={labelCls}>Preview Video URL</label>
            <input className={inputCls} value={form.previewVideo} onChange={(e) => setForm((f) => ({ ...f, previewVideo: e.target.value }))} placeholder="https://youtube.com/..." />
          </div>
        </div>
      </div>

      {/* Instructor */}
      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-white font-semibold">Instructor</h2>
        <div>
          <label className={labelCls}>Instructor Name *</label>
          <input className={inputCls} value={form.instructorName} onChange={(e) => setForm((f) => ({ ...f, instructorName: e.target.value }))} required />
        </div>
        <div>
          <label className={labelCls}>Instructor Bio</label>
          <textarea className={inputCls} rows={3} value={form.instructorBio} onChange={(e) => setForm((f) => ({ ...f, instructorBio: e.target.value }))} />
        </div>
      </div>

      {/* Highlights */}
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white font-semibold">What You&apos;ll Learn</h2>
          <button type="button" onClick={() => setHighlights((h) => [...h, ""])} className="text-xs text-brand-500 hover:text-brand-400 flex items-center gap-1">
            <Plus size={12} /> Add Point
          </button>
        </div>
        {highlights.map((h, i) => (
          <div key={i} className="flex gap-2">
            <input className={`${inputCls} flex-1`} value={h} onChange={(e) => setHighlights((prev) => prev.map((x, j) => j === i ? e.target.value : x))} placeholder={`Learning point ${i + 1}`} />
            <button type="button" onClick={() => setHighlights((prev) => prev.filter((_, j) => j !== i))} className="p-2 text-white/20 hover:text-rose-400 transition-colors">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Curriculum */}
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white font-semibold">Curriculum</h2>
          <button type="button" onClick={() => setCurriculum((c) => [...c, { section: "New Section", lessons: [{ title: "", duration: "5 min", free: false }] }])} className="text-xs text-brand-500 hover:text-brand-400 flex items-center gap-1">
            <Plus size={12} /> Add Section
          </button>
        </div>
        {curriculum.map((section, si) => (
          <div key={si} className="bg-white/3 rounded-xl p-4 space-y-3 border border-white/5">
            <div className="flex gap-2">
              <input className={`${inputCls} flex-1`} value={section.section} onChange={(e) => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, section: e.target.value } : s))} placeholder="Section title" />
              <button type="button" onClick={() => setCurriculum((c) => c.filter((_, j) => j !== si))} className="p-2 text-white/20 hover:text-rose-400 transition-colors"><Trash2 size={14} /></button>
            </div>
            {section.lessons.map((lesson, li) => (
              <div key={li} className="flex items-center gap-2">
                <input className={`${inputCls} flex-1`} value={lesson.title} onChange={(e) => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, lessons: s.lessons.map((l, k) => k === li ? { ...l, title: e.target.value } : l) } : s))} placeholder="Lesson title" />
                <input className={`${inputCls} w-24`} value={lesson.duration} onChange={(e) => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, lessons: s.lessons.map((l, k) => k === li ? { ...l, duration: e.target.value } : l) } : s))} placeholder="5 min" />
                <label className="flex items-center gap-1 text-xs text-white/40 shrink-0">
                  <input type="checkbox" checked={lesson.free} onChange={(e) => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, lessons: s.lessons.map((l, k) => k === li ? { ...l, free: e.target.checked } : l) } : s))} className="accent-brand-500" />
                  Free
                </label>
                <button type="button" onClick={() => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, lessons: s.lessons.filter((_, k) => k !== li) } : s))} className="p-1.5 text-white/20 hover:text-rose-400 transition-colors"><Trash2 size={12} /></button>
              </div>
            ))}
            <button type="button" onClick={() => setCurriculum((c) => c.map((s, j) => j === si ? { ...s, lessons: [...s.lessons, { title: "", duration: "5 min", free: false }] } : s))} className="text-xs text-white/30 hover:text-white flex items-center gap-1 pl-1">
              <Plus size={11} /> Add Lesson
            </button>
          </div>
        ))}
      </div>

      {/* Settings */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4">Visibility</h2>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="w-4 h-4 accent-brand-500" />
            <span className="text-sm text-white/60">Featured on homepage</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="w-4 h-4 accent-brand-500" />
            <span className="text-sm text-white/60">Published (visible to public)</span>
          </label>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button type="submit" loading={loading}>{isEdit ? "Update Course" : "Create Course"}</Button>
        <button type="button" onClick={() => router.back()} className="text-sm text-white/40 hover:text-white transition-colors">Cancel</button>
      </div>
    </form>
  );
}

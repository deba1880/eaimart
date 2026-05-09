"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { CourseCategory } from "@prisma/client";

const levels = ["Beginner", "Intermediate", "Advanced"];
const sortOptions = [
  { label: "Newest First", value: "" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

interface CoursesFilterProps {
  categories: CourseCategory[];
  selectedCategory?: string;
  selectedLevel?: string;
  selectedSort?: string;
  query?: string;
}

export default function CoursesFilter({
  categories,
  selectedCategory,
  selectedLevel,
  selectedSort,
  query,
}: CoursesFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const update = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearAll = () => router.push(pathname);

  const hasFilters = selectedCategory || selectedLevel || selectedSort || query;

  return (
    <div className="glass rounded-2xl p-5 space-y-6 sticky top-24">
      {/* Search */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-white/30 block mb-3">Search</label>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            defaultValue={query}
            placeholder="Search courses..."
            onChange={(e) => update("q", e.target.value || undefined)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-white/30 block mb-3">Category</label>
        <div className="space-y-1">
          <button
            onClick={() => update("category", undefined)}
            className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${!selectedCategory ? "bg-brand-500/20 text-brand-300 font-semibold" : "text-white/50 hover:text-white hover:bg-white/5"}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => update("category", cat.slug)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${selectedCategory === cat.slug ? "bg-brand-500/20 text-brand-300 font-semibold" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Level */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-white/30 block mb-3">Level</label>
        <div className="space-y-1">
          <button
            onClick={() => update("level", undefined)}
            className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${!selectedLevel ? "bg-brand-500/20 text-brand-300 font-semibold" : "text-white/50 hover:text-white hover:bg-white/5"}`}
          >
            All Levels
          </button>
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => update("level", l)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${selectedLevel === l ? "bg-brand-500/20 text-brand-300 font-semibold" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-white/30 block mb-3">Sort By</label>
        <div className="space-y-1">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => update("sort", opt.value || undefined)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${(selectedSort ?? "") === opt.value ? "bg-brand-500/20 text-brand-300 font-semibold" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={clearAll}
          className="w-full flex items-center justify-center gap-2 py-2 text-xs text-white/40 hover:text-white border border-white/10 rounded-xl hover:border-white/20 transition-all"
        >
          <X size={12} /> Clear All Filters
        </button>
      )}
    </div>
  );
}

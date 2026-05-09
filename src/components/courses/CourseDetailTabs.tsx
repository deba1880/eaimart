"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle, Lock, PlayCircle, User } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import GlassCard from "@/components/ui/GlassCard";
import type { Course, CourseCategory, Testimonial } from "@prisma/client";

interface CurriculumLesson {
  title: string;
  duration: string;
  free: boolean;
}

interface CurriculumSection {
  section: string;
  lessons: CurriculumLesson[];
}

type CourseWithRelations = Course & {
  category: CourseCategory;
  testimonials: Testimonial[];
};

interface Props {
  course: CourseWithRelations;
  highlights: string[];
}

const tabs = ["Overview", "Curriculum", "Instructor", "Reviews"];

export default function CourseDetailTabs({ course, highlights }: Props) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [openSections, setOpenSections] = useState<Set<number>>(new Set([0]));

  const curriculum = Array.isArray(course.curriculum)
    ? (course.curriculum as unknown as CurriculumSection[])
    : [];

  const toggleSection = (i: number) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const totalLessons = curriculum.reduce((acc, s) => acc + s.lessons.length, 0);

  return (
    <div>
      {/* Tab bar */}
      <div className="flex border-b border-white/10 mb-8 gap-0 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-all -mb-px ${
              activeTab === tab
                ? "border-brand-500 text-white"
                : "border-transparent text-white/40 hover:text-white/70"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === "Overview" && (
        <div className="space-y-8">
          {highlights.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4">What You&apos;ll Learn</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-white/60">
                    <CheckCircle size={15} className="text-brand-500 mt-0.5 shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Course Description</h3>
            <div className="text-white/50 text-sm leading-7 whitespace-pre-line">{course.longDesc}</div>
          </div>
        </div>
      )}

      {/* Curriculum */}
      {activeTab === "Curriculum" && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Course Curriculum</h3>
            <span className="text-xs text-white/30">{curriculum.length} sections · {totalLessons} lessons</span>
          </div>
          <div className="space-y-3">
            {curriculum.map((section, i) => (
              <GlassCard key={i}>
                <button
                  onClick={() => toggleSection(i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <div>
                    <p className="font-semibold text-white text-sm">{section.section}</p>
                    <p className="text-xs text-white/30 mt-0.5">{section.lessons.length} lessons</p>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-white/40 transition-transform ${openSections.has(i) ? "rotate-180" : ""}`}
                  />
                </button>
                {openSections.has(i) && (
                  <div className="border-t border-white/5 px-5 py-3 space-y-2">
                    {section.lessons.map((lesson, j) => (
                      <div key={j} className="flex items-center gap-3 py-1.5">
                        {lesson.free ? (
                          <PlayCircle size={14} className="text-brand-500 shrink-0" />
                        ) : (
                          <Lock size={14} className="text-white/25 shrink-0" />
                        )}
                        <span className={`text-sm flex-1 ${lesson.free ? "text-white/70" : "text-white/40"}`}>{lesson.title}</span>
                        <span className="text-xs text-white/25">{lesson.duration}</span>
                        {lesson.free && (
                          <span className="text-xs text-brand-500 font-medium">Preview</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* Instructor */}
      {activeTab === "Instructor" && (
        <div>
          <h3 className="text-lg font-bold text-white mb-6">Your Instructor</h3>
          <GlassCard className="p-6">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-brand-gradient flex items-center justify-center shrink-0">
                <User size={28} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">{course.instructorName}</h4>
                <p className="text-white/40 text-sm mt-0.5">{course.category.name} Expert</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-white/30">
                  <span>⭐ 4.8 Rating</span>
                  <span>👨‍🎓 5,200+ Students</span>
                  <span>📚 12 Courses</span>
                </div>
                {course.instructorBio && (
                  <p className="mt-4 text-sm text-white/50 leading-relaxed">{course.instructorBio}</p>
                )}
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Reviews */}
      {activeTab === "Reviews" && (
        <div>
          <div className="flex items-center gap-6 mb-8">
            <div className="text-center">
              <p className="text-6xl font-black text-white">4.8</p>
              <StarRating rating={4.8} size="md" className="justify-center mt-1" />
              <p className="text-white/30 text-xs mt-1">Course Rating</p>
            </div>
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map((n) => {
                const pct = n === 5 ? 72 : n === 4 ? 18 : n === 3 ? 7 : n === 2 ? 2 : 1;
                return (
                  <div key={n} className="flex items-center gap-3">
                    <span className="text-xs text-white/40 w-3">{n}</span>
                    <StarSvg size={10} className="text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-white/30 w-8">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {course.testimonials.length > 0 ? (
            <div className="space-y-4">
              {course.testimonials.map((t: Testimonial) => (
                <GlassCard key={t.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white text-sm">{t.name}</p>
                      <p className="text-xs text-white/30">{t.role}</p>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                  <p className="mt-3 text-sm text-white/50 leading-relaxed">{t.content}</p>
                </GlassCard>
              ))}
            </div>
          ) : (
            <p className="text-white/30 text-sm">No reviews yet. Be the first to review!</p>
          )}
        </div>
      )}
    </div>
  );
}

function StarSvg({ size, className }: { size: number; className: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

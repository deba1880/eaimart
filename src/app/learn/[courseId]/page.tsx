import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Link from "next/link";
import Image from "next/image";
import {
  PlayCircle, CheckCircle, Lock, Clock, BookOpen,
  ChevronLeft, GraduationCap, Award, Users, Star,
} from "lucide-react";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { Session } from "next-auth";
import Navbar from "@/components/ui/Navbar";

type CurriculumSection = {
  section: string;
  lessons: { title: string; duration: string; free?: boolean }[];
};

export default async function LearnPage({ params }: { params: { courseId: string } }) {
  const session = await getServerSession(authOptions);
  const userId = (session as Session | null)?.user?.id;
  if (!userId) redirect(`/login?callbackUrl=/learn/${params.courseId}`);

  const [course, enrollment] = await Promise.all([
    prisma.course.findUnique({
      where: { id: params.courseId },
      include: { category: true },
    }),
    prisma.enrollment.findFirst({
      where: { userId, courseId: params.courseId, paymentStatus: "paid" },
    }),
  ]);

  if (!course) notFound();
  if (!enrollment) redirect(`/courses/${course.category.slug}/${course.slug}`);

  const curriculum = (course.curriculum ?? []) as CurriculumSection[];
  const totalLessons = curriculum.reduce((s, sec) => s + sec.lessons.length, 0);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Top bar */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-dark-800/95 backdrop-blur-xl border-b border-white/5 h-12 flex items-center px-4 gap-4">
        <Link href="/my-orders"
          className="flex items-center gap-1.5 text-white/40 hover:text-white text-xs transition-colors">
          <ChevronLeft size={14} /> My Orders
        </Link>
        <span className="text-white/10">|</span>
        <span className="text-white/60 text-xs truncate max-w-sm">{course.title}</span>
        <span className="ml-auto flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
          <CheckCircle size={13} /> Enrolled
        </span>
      </div>

      <div className="pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Video placeholder */}
              <div className="aspect-video rounded-2xl overflow-hidden bg-dark-700 border border-white/5 flex items-center justify-center relative mb-6">
                {course.thumbnail ? (
                  <Image src={course.thumbnail} alt={course.title} fill className="object-cover opacity-30" />
                ) : (
                  <div className="absolute inset-0 bg-brand-gradient opacity-10" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-4 cursor-not-allowed">
                    <PlayCircle size={36} className="text-white/60" />
                  </div>
                  <p className="text-white/50 text-sm font-semibold">Video Player</p>
                  <p className="text-white/25 text-xs mt-1">Coming soon — course content is being prepared</p>
                </div>
              </div>

              {/* Course title */}
              <h1 className="text-2xl font-black text-white mb-2">{course.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/40 mb-6">
                <span className="flex items-center gap-1"><Clock size={13} /> {course.duration}</span>
                <span className="flex items-center gap-1"><BookOpen size={13} /> {totalLessons} lessons</span>
                <span className="flex items-center gap-1"><Star size={13} className="text-amber-400" /> 4.8</span>
                <span className="flex items-center gap-1"><Users size={13} /> 1,200+ students</span>
                <span className="text-brand-500 font-semibold">{course.level}</span>
              </div>

              {/* Coming soon notice */}
              <div className="glass rounded-2xl p-6 mb-6 border border-brand-500/20 bg-brand-500/5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                    <GraduationCap size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Learning Platform — Coming Soon</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      We&apos;re building an amazing interactive learning experience for you. Your enrollment is confirmed and
                      you&apos;ll have full access to all video lessons, quizzes, and downloadable resources once we launch.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-white/5">
                        <div className="w-1/3 h-full rounded-full bg-brand-gradient" />
                      </div>
                      <span className="text-white/30 text-xs">~33% ready</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Curriculum */}
              <div className="glass rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5">
                  <h2 className="text-white font-bold">Course Curriculum</h2>
                  <p className="text-white/40 text-xs mt-0.5">{curriculum.length} sections · {totalLessons} lessons</p>
                </div>
                <div className="divide-y divide-white/5">
                  {curriculum.map((section, si) => (
                    <div key={si}>
                      <div className="px-6 py-3 bg-white/2">
                        <p className="text-white/70 text-sm font-semibold">{section.section}</p>
                        <p className="text-white/30 text-xs mt-0.5">{section.lessons.length} lessons</p>
                      </div>
                      <div className="divide-y divide-white/[0.03]">
                        {section.lessons.map((lesson, li) => (
                          <div key={li} className="flex items-center gap-3 px-6 py-3">
                            <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                              <Lock size={11} className="text-white/20" />
                            </div>
                            <span className="flex-1 text-sm text-white/50 truncate">{lesson.title}</span>
                            <span className="text-xs text-white/20 shrink-0">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  {curriculum.length === 0 && (
                    <div className="px-6 py-10 text-center text-white/30 text-sm">
                      Curriculum details coming soon
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-72 shrink-0">
              <div className="glass rounded-2xl p-5 sticky top-28 space-y-5">
                <h3 className="text-white font-bold">Your Progress</h3>

                {/* Progress ring placeholder */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-4 border-white/10 flex items-center justify-center relative shrink-0">
                    <span className="text-white font-bold text-sm">0%</span>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm font-semibold">Not started</p>
                    <p className="text-white/30 text-xs mt-0.5">0 of {totalLessons} lessons</p>
                  </div>
                </div>

                <div className="h-1.5 rounded-full bg-white/5">
                  <div className="w-0 h-full rounded-full bg-brand-gradient" />
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-3 text-sm text-white/40">
                    <Award size={14} className="text-brand-500 shrink-0" />
                    Certificate on completion
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/40">
                    <Clock size={14} className="text-brand-500 shrink-0" />
                    {course.duration} total content
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/40">
                    <BookOpen size={14} className="text-brand-500 shrink-0" />
                    {totalLessons} lessons
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <p className="text-xs text-white/20 text-center">
                    Full access unlocked · Lifetime
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

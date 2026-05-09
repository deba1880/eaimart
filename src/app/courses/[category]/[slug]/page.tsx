import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Clock, BarChart2, Globe, Award, Monitor, BookOpen } from "lucide-react";
import prisma from "@/lib/prisma";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import CourseDetailTabs from "@/components/courses/CourseDetailTabs";
import CheckoutSidebar from "@/components/courses/CheckoutSidebar";
import CourseCard from "@/components/ui/CourseCard";
import type { Metadata } from "next";
import { categoryColorMap } from "@/lib/utils";

interface Props {
  params: { category: string; slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await prisma.course.findFirst({
    where: { slug: params.slug, category: { slug: params.category } },
    include: { category: true },
  });
  if (!course) return {};
  return {
    title: `${course.title} — eAI Academy`,
    description: course.shortDesc,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const course = await prisma.course.findFirst({
    where: {
      slug: params.slug,
      published: true,
      category: { slug: params.category },
    },
    include: {
      category: true,
      testimonials: { take: 6, orderBy: { createdAt: "desc" } },
    },
  });

  if (!course) notFound();

  const related = await prisma.course.findMany({
    where: { categoryId: course.categoryId, published: true, NOT: { id: course.id } },
    include: { category: true },
    take: 3,
  });

  const highlights = Array.isArray(course.highlights) ? course.highlights as string[] : [];

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20">
        {/* Hero banner */}
        <div className="bg-dark-800 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs text-white/30 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={12} />
              <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
              <ChevronRight size={12} />
              <Link href={`/courses?category=${course.category.slug}`} className="hover:text-white transition-colors">{course.category.name}</Link>
              <ChevronRight size={12} />
              <span className="text-white/50 truncate max-w-xs">{course.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row gap-10">
              {/* Left: Course info */}
              <div className="flex-1 min-w-0">
                <Badge color={categoryColorMap[course.category.slug] ?? "default"} size="md" className="mb-4">
                  {course.category.name}
                </Badge>
                <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">{course.title}</h1>
                <p className="mt-4 text-white/50 text-base leading-relaxed">{course.shortDesc}</p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/40">
                  <span className="flex items-center gap-1.5"><Clock size={14} />{course.duration}</span>
                  <span className="flex items-center gap-1.5"><BarChart2 size={14} />{course.level}</span>
                  <span className="flex items-center gap-1.5"><Globe size={14} />{course.language}</span>
                  <span className="flex items-center gap-1.5"><Award size={14} />Certificate Included</span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <StarRating rating={4.8} size="md" showCount count={1240} />
                  <span className="text-white/40 text-sm">1,240 students enrolled</span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-white/40">
                  <Monitor size={14} />
                  <span>Taught by <span className="text-white font-medium">{course.instructorName}</span></span>
                </div>
              </div>

              {/* Right: thumbnail (hero only on lg) */}
              <div className="hidden lg:block w-80 shrink-0">
                <div className="aspect-video rounded-2xl overflow-hidden bg-dark-600">
                  {course.thumbnail ? (
                    <Image src={course.thumbnail} alt={course.title} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-brand-gradient opacity-30 flex items-center justify-center">
                      <BookOpen size={48} className="text-white/30" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content + Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main content */}
            <div className="flex-1 min-w-0">
              <CourseDetailTabs course={course} highlights={highlights} />
            </div>

            {/* Sticky checkout sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <div className="sticky top-24">
                <CheckoutSidebar course={course} />
              </div>
            </div>
          </div>

          {/* Related courses */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-white mb-6">More in {course.category.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((r) => (
                  <CourseCard
                    key={r.id}
                    id={r.id}
                    title={r.title}
                    slug={r.slug}
                    categorySlug={r.category.slug}
                    categoryName={r.category.name}
                    categoryColor={categoryColorMap[r.category.slug] ?? "default"}
                    price={r.price}
                    discountPrice={r.discountPrice}
                    level={r.level}
                    duration={r.duration}
                    thumbnail={r.thumbnail}
                    shortDesc={r.shortDesc}
                    instructorName={r.instructorName}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

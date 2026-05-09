import { Suspense } from "react";
import prisma from "@/lib/prisma";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import CourseCard from "@/components/ui/CourseCard";
import CoursesFilter from "@/components/courses/CoursesFilter";
import type { Metadata } from "next";
import { categoryColorMap } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All Courses — eAI Academy",
  description: "Browse 200+ expert-led courses in Technology, Marketing, Business, Mechanical & Electrical engineering.",
};

interface SearchParams {
  category?: string;
  level?: string;
  sort?: string;
  q?: string;
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category, level, sort, q } = searchParams;

  const where = {
    published: true,
    ...(category ? { category: { slug: category } } : {}),
    ...(level ? { level } : {}),
    ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" as const } }, { shortDesc: { contains: q, mode: "insensitive" as const } }] } : {}),
  };

  const orderBy =
    sort === "price-asc" ? { price: "asc" as const } :
    sort === "price-desc" ? { price: "desc" as const } :
    { createdAt: "desc" as const };

  const [courses, categories] = await Promise.all([
    prisma.course.findMany({
      where,
      include: { category: true },
      orderBy,
    }),
    prisma.courseCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-white">
              {category
                ? `${categories.find((c) => c.slug === category)?.name ?? ""} Courses`
                : "All Courses"}
            </h1>
            <p className="text-white/40 mt-2 text-sm">
              {courses.length} course{courses.length !== 1 ? "s" : ""} found
              {q ? ` for "${q}"` : ""}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar filters */}
            <aside className="w-full lg:w-64 shrink-0">
              <Suspense>
                <CoursesFilter
                  categories={categories}
                  selectedCategory={category}
                  selectedLevel={level}
                  selectedSort={sort}
                  query={q}
                />
              </Suspense>
            </aside>

            {/* Course grid */}
            <div className="flex-1">
              {courses.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-white/30 text-lg">No courses found.</p>
                  <p className="text-white/20 text-sm mt-2">Try adjusting your filters.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {courses.map((course) => (
                    <CourseCard
                      key={course.id}
                      id={course.id}
                      title={course.title}
                      slug={course.slug}
                      categorySlug={course.category.slug}
                      categoryName={course.category.name}
                      categoryColor={categoryColorMap[course.category.slug] ?? "default"}
                      price={course.price}
                      discountPrice={course.discountPrice}
                      level={course.level}
                      duration={course.duration}
                      thumbnail={course.thumbnail}
                      shortDesc={course.shortDesc}
                      instructorName={course.instructorName}
                      rating={4.5}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

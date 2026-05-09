"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CourseCard from "@/components/ui/CourseCard";
import Button from "@/components/ui/Button";
import type { Course, CourseCategory } from "@prisma/client";
import { categoryColorMap } from "@/lib/utils";

type CourseWithCategory = Course & { category: CourseCategory };

interface FeaturedCoursesSectionProps {
  courses: CourseWithCategory[];
}

export default function FeaturedCoursesSection({ courses }: FeaturedCoursesSectionProps) {
  if (courses.length === 0) return null;

  return (
    <section className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <SectionHeader
            eyebrow="Hand-picked"
            title="Featured Courses"
            subtitle="Curated by our experts. Built for real-world outcomes."
            centered={false}
          />
          <Link href="/courses" className="shrink-0">
            <Button variant="outline" size="sm" className="group">
              View All <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <CourseCard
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
                enrollmentCount={0}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

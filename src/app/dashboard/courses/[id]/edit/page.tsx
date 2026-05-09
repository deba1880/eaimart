import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import CourseForm from "@/components/dashboard/CourseForm";

export default async function EditCoursePage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!["ADMIN", "MANAGER"].includes(role ?? "")) redirect("/dashboard");

  const [course, categories] = await Promise.all([
    prisma.course.findUnique({ where: { id: params.id } }),
    prisma.courseCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!course) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-8">Edit Course</h1>
      <CourseForm categories={categories} course={course} />
    </div>
  );
}

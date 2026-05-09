import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import CourseForm from "@/components/dashboard/CourseForm";

export default async function NewCoursePage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!["ADMIN", "MANAGER"].includes(role ?? "")) redirect("/dashboard");

  const categories = await prisma.courseCategory.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-8">Create New Course</h1>
      <CourseForm categories={categories} />
    </div>
  );
}

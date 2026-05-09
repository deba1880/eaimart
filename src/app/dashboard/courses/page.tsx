import Link from "next/link";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Badge from "@/components/ui/Badge";
import { formatPrice, categoryColorMap } from "@/lib/utils";
import PublishToggle from "@/components/dashboard/PublishToggle";
import DeleteCourseButton from "@/components/dashboard/DeleteCourseButton";

export default async function AdminCoursesPage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string })?.role;
  if (!["ADMIN", "MANAGER"].includes(role ?? "")) redirect("/dashboard");

  const courses = await prisma.course.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Courses</h1>
          <p className="text-white/40 text-sm mt-1">{courses.length} courses total</p>
        </div>
        <Link
          href="/dashboard/courses/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-glow-sm hover:shadow-glow-md transition-shadow"
        >
          <Plus size={16} /> New Course
        </Link>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left px-5 py-3.5 text-white/40 font-medium">Title</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden md:table-cell">Category</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden lg:table-cell">Price</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium hidden lg:table-cell">Level</th>
              <th className="text-left px-5 py-3.5 text-white/40 font-medium">Status</th>
              <th className="text-right px-5 py-3.5 text-white/40 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                <td className="px-5 py-4">
                  <div>
                    <p className="text-white font-medium line-clamp-1">{course.title}</p>
                    <p className="text-white/30 text-xs mt-0.5 hidden sm:block">{course.slug}</p>
                  </div>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <Badge color={categoryColorMap[course.category.slug] ?? "default"}>
                    {course.category.name}
                  </Badge>
                </td>
                <td className="px-5 py-4 text-white/60 hidden lg:table-cell">
                  {course.discountPrice ? (
                    <span>{formatPrice(course.discountPrice)} <span className="line-through text-white/25">{formatPrice(course.price)}</span></span>
                  ) : formatPrice(course.price)}
                </td>
                <td className="px-5 py-4 text-white/50 hidden lg:table-cell">{course.level}</td>
                <td className="px-5 py-4">
                  <PublishToggle courseId={course.id} published={course.published} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/courses/${course.category.slug}/${course.slug}`}
                      target="_blank"
                      className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Eye size={15} />
                    </Link>
                    <Link
                      href={`/dashboard/courses/${course.id}/edit`}
                      className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Pencil size={15} />
                    </Link>
                    {role === "ADMIN" && <DeleteCourseButton courseId={course.id} title={course.title} />}
                  </div>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-white/25">
                  No courses yet. <Link href="/dashboard/courses/new" className="text-brand-500 hover:underline">Create one →</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

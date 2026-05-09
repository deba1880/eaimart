import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminOrManager } from "@/lib/auth-helpers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const published = searchParams.get("published");

  const courses = await prisma.course.findMany({
    where: {
      ...(category ? { category: { slug: category } } : {}),
      ...(published !== null ? { published: published === "true" } : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminOrManager();
  if (auth.error) return auth.error;

  const body = await req.json();
  const course = await prisma.course.create({ data: body, include: { category: true } });
  return NextResponse.json(course, { status: 201 });
}

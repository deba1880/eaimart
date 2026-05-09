import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin, requireAdminOrManager } from "@/lib/auth-helpers";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const course = await prisma.course.findUnique({
    where: { id: params.id },
    include: { category: true, testimonials: true },
  });
  if (!course) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(course);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAdminOrManager();
  if (auth.error) return auth.error;

  const body = await req.json();
  const course = await prisma.course.update({
    where: { id: params.id },
    data: body,
    include: { category: true },
  });
  return NextResponse.json(course);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  await prisma.course.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}

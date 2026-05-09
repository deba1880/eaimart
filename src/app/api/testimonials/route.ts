import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminOrManager } from "@/lib/auth-helpers";

export async function GET() {
  const testimonials = await prisma.testimonial.findMany({
    include: { course: { select: { title: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(testimonials);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminOrManager();
  if (auth.error) return auth.error;

  const body = await req.json();
  const testimonial = await prisma.testimonial.create({ data: body });
  return NextResponse.json(testimonial, { status: 201 });
}

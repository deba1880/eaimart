import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminOrManager } from "@/lib/auth-helpers";

export async function GET() {
  const auth = await requireAdminOrManager();
  if (auth.error) return auth.error;

  const [enrollments, stats] = await Promise.all([
    prisma.enrollment.findMany({
      include: { course: { select: { title: true, slug: true, category: { select: { name: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.enrollment.aggregate({
      _count: { _all: true },
      _sum: { amount: true },
      where: { paymentStatus: "paid" },
    }),
  ]);

  return NextResponse.json({ enrollments, stats });
}

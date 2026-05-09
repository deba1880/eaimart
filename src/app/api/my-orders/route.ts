import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { Session } from "next-auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = (session as Session | null)?.user?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const enrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: { course: { include: { category: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(enrollments);
}

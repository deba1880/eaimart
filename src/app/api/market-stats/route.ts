import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdminOrManager } from "@/lib/auth-helpers";

export async function GET() {
  const stats = await prisma.marketStat.findMany({ orderBy: [{ category: "asc" }, { sortOrder: "asc" }] });
  return NextResponse.json(stats);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminOrManager();
  if (auth.error) return auth.error;

  const body = await req.json();
  const stat = await prisma.marketStat.create({ data: body });
  return NextResponse.json(stat, { status: 201 });
}

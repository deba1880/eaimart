import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const stateId = req.nextUrl.searchParams.get("stateId");
  const cities = await prisma.city.findMany({
    where: stateId ? { stateId: parseInt(stateId) } : undefined,
    orderBy: { name: "asc" },
  });
  return NextResponse.json(cities);
}

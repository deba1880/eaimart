import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const [totalProducts, totalOrders, totalCustomers, lowStockCount, pendingOrders, revenueToday] =
    await Promise.all([
      prisma.product.count({ where: { isActive: true } }),
      prisma.order.count(),
      prisma.customer.count(),
      prisma.product.count({ where: { isActive: true, stock: { lte: prisma.product.fields.minStock } } }),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.aggregate({
        where: { createdAt: { gte: todayStart }, status: { not: "CANCELLED" } },
        _sum: { total: true },
      }),
    ]);

  return NextResponse.json({
    totalProducts,
    totalOrders,
    totalCustomers,
    lowStockCount,
    pendingOrders,
    revenueToday: revenueToday._sum.total ?? 0,
  });
}

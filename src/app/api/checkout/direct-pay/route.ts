import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { Session } from "next-auth";

function makeReceiptId() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const r = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `RCP-${d}-${r}`;
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = (session as Session | null)?.user?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const receiptId = makeReceiptId();

  if (body.cart) {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { course: true },
    });
    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const courseIds = cartItems.map((i) => i.courseId);
    const alreadyPaid = await prisma.enrollment.findMany({
      where: { userId, courseId: { in: courseIds }, paymentStatus: "paid" },
      select: { courseId: true },
    });
    const paidSet = new Set(alreadyPaid.map((e) => e.courseId));
    const toBuy = cartItems.filter((i) => !paidSet.has(i.courseId));

    if (toBuy.length === 0) {
      return NextResponse.json({ error: "Already enrolled in all cart courses" }, { status: 409 });
    }

    const enrollments = await prisma.$transaction(
      toBuy.map((item) =>
        prisma.enrollment.create({
          data: {
            userId,
            courseId: item.courseId,
            razorpayOrderId: receiptId,
            razorpayPaymentId: "DEMO",
            paymentStatus: "paid",
            amount: item.course.discountPrice ?? item.course.price,
          },
        })
      )
    );

    await prisma.cartItem.deleteMany({
      where: { userId, courseId: { in: toBuy.map((i) => i.courseId) } },
    });

    return NextResponse.json({
      success: true,
      receiptId,
      courseCount: toBuy.length,
      total: toBuy.reduce((s, i) => s + (i.course.discountPrice ?? i.course.price), 0),
      enrollmentId: enrollments[0].id,
    });
  }

  // Single course
  const { courseId } = body;
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course || !course.published) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  const existing = await prisma.enrollment.findFirst({
    where: { userId, courseId, paymentStatus: "paid" },
  });
  if (existing) return NextResponse.json({ error: "Already enrolled" }, { status: 409 });

  const enrollment = await prisma.enrollment.create({
    data: {
      userId,
      courseId,
      razorpayOrderId: receiptId,
      razorpayPaymentId: "DEMO",
      paymentStatus: "paid",
      amount: course.discountPrice ?? course.price,
    },
  });

  await prisma.cartItem.deleteMany({ where: { userId, courseId } });

  return NextResponse.json({
    success: true,
    receiptId,
    courseCount: 1,
    total: course.discountPrice ?? course.price,
    enrollmentId: enrollment.id,
  });
}

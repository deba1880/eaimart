import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createHmac } from "crypto";
import prisma from "@/lib/prisma";
import type { Session } from "next-auth";

export async function POST(req: NextRequest) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex");

  if (expected !== razorpay_signature) {
    return NextResponse.json({ success: false, error: "Signature mismatch" }, { status: 400 });
  }

  await prisma.enrollment.updateMany({
    where: { razorpayOrderId: razorpay_order_id },
    data: {
      razorpayPaymentId: razorpay_payment_id,
      paymentStatus: "paid",
    },
  });

  // Clear cart items for enrolled courses
  const session = await getServerSession(authOptions);
  const userId = (session as Session | null)?.user?.id;
  if (userId) {
    const enrollments = await prisma.enrollment.findMany({
      where: { razorpayOrderId: razorpay_order_id, userId },
      select: { courseId: true },
    });
    const courseIds = enrollments.map((e) => e.courseId);
    if (courseIds.length > 0) {
      await prisma.cartItem.deleteMany({ where: { userId, courseId: { in: courseIds } } });
    }
  }

  return NextResponse.json({ success: true });
}

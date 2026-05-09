import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Razorpay from "razorpay";
import type { Session } from "next-auth";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID ?? "",
  key_secret: process.env.RAZORPAY_KEY_SECRET ?? "",
});

export async function POST() {
  const session = await getServerSession(authOptions);
  const userId = (session as Session | null)?.user?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: { course: true },
  });
  if (cartItems.length === 0) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });

  const total = cartItems.reduce((sum, item) => {
    return sum + (item.course.discountPrice ?? item.course.price);
  }, 0);

  const order = await razorpay.orders.create({
    amount: Math.round(total * 100),
    currency: "INR",
    receipt: `cart_${userId}_${Date.now()}`,
  });

  // Create pending enrollments for all cart items
  await prisma.enrollment.createMany({
    data: cartItems.map((item) => ({
      userId,
      courseId: item.courseId,
      razorpayOrderId: order.id,
      paymentStatus: "pending",
      amount: item.course.discountPrice ?? item.course.price,
    })),
    skipDuplicates: true,
  });

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
    courseCount: cartItems.length,
    total,
  });
}

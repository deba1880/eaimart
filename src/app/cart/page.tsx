"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ShoppingCart, ArrowRight, BookOpen, Loader2, X, ShieldCheck } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { formatPrice } from "@/lib/utils";
import type { Course, CourseCategory } from "@prisma/client";

type CartItemWithCourse = {
  id: string;
  courseId: string;
  addedAt: string;
  course: Course & { category: CourseCategory };
};

export default function CartPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<CartItemWithCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [purchasing, setPurchasing] = useState(false);

  const fetchCart = useCallback(async () => {
    const res = await fetch("/api/cart");
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/cart");
      return;
    }
    if (status === "authenticated") fetchCart();
  }, [status, router, fetchCart]);

  const removeItem = async (courseId: string) => {
    setItems((prev) => prev.filter((i) => i.courseId !== courseId));
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });
  };

  const total = items.reduce((sum, item) => sum + (item.course.discountPrice ?? item.course.price), 0);
  const originalTotal = items.reduce((sum, item) => sum + item.course.price, 0);
  const savings = originalTotal - total;

  const handleConfirmedPurchase = async () => {
    setPurchasing(true);
    try {
      const res = await fetch("/api/checkout/direct-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart: true }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error ?? "Purchase failed");
      router.push(`/checkout/success?cart=1&receipt=${data.receiptId}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
      setPurchasing(false);
      setShowConfirm(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <Loader2 size={32} className="text-brand-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass rounded-2xl p-6 max-w-md w-full border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-xl">Confirm Purchase</h2>
              <button onClick={() => setShowConfirm(false)} className="p-1 text-white/30 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <p className="text-white/40 text-sm mb-4">
              You are about to purchase {items.length} course{items.length > 1 ? "s" : ""}
            </p>

            <div className="space-y-2.5 mb-4 max-h-52 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/70 truncate">{item.course.title}</span>
                  <span className="text-white font-semibold shrink-0">
                    {formatPrice(item.course.discountPrice ?? item.course.price)}
                  </span>
                </div>
              ))}
            </div>

            {savings > 0 && (
              <div className="flex justify-between text-sm text-emerald-400 mb-1">
                <span>Savings</span>
                <span>- {formatPrice(savings)}</span>
              </div>
            )}
            <div className="border-t border-white/10 pt-3 mb-5 flex justify-between">
              <span className="text-white font-bold">Total</span>
              <span className="text-white font-bold text-lg">{formatPrice(total)}</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/30 mb-5">
              <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
              30-day money-back guarantee on all courses
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 border border-white/10 text-white/60 hover:text-white rounded-xl text-sm font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmedPurchase}
                disabled={purchasing}
                className="flex-1 py-2.5 bg-brand-gradient text-white font-bold rounded-xl text-sm shadow-glow-sm hover:shadow-glow-md transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {purchasing && <Loader2 size={14} className="animate-spin" />}
                {purchasing ? "Processing…" : "Confirm Purchase"}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black text-white mb-2">Your Cart</h1>
          <p className="text-white/40 text-sm mb-8">{items.length} course{items.length !== 1 ? "s" : ""} added</p>

          {items.length === 0 ? (
            <div className="glass rounded-2xl p-16 text-center">
              <ShoppingCart size={48} className="text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-lg">Your cart is empty</p>
              <Link href="/courses" className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-brand-gradient text-white font-semibold rounded-xl text-sm shadow-glow-sm hover:shadow-glow-md transition-all">
                Browse Courses <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Cart items */}
              <div className="flex-1 space-y-3">
                {items.map((item) => {
                  const price = item.course.discountPrice ?? item.course.price;
                  return (
                    <div key={item.id} className="glass rounded-2xl p-4 flex gap-4">
                      <div className="relative w-28 aspect-video rounded-xl overflow-hidden shrink-0 bg-dark-600">
                        {item.course.thumbnail ? (
                          <Image src={item.course.thumbnail} alt={item.course.title} fill className="object-cover" />
                        ) : (
                          <div className="w-full h-full bg-brand-gradient opacity-20 flex items-center justify-center">
                            <BookOpen size={20} className="text-white/30" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <Link href={`/courses/${item.course.category.slug}/${item.course.slug}`}
                          className="text-white font-semibold text-sm leading-snug hover:text-brand-500 transition-colors line-clamp-2">
                          {item.course.title}
                        </Link>
                        <p className="text-white/40 text-xs mt-1">{item.course.category.name} · {item.course.level}</p>
                        <p className="text-white/30 text-xs mt-0.5">by {item.course.instructorName}</p>
                      </div>

                      <div className="flex flex-col items-end justify-between shrink-0">
                        <div className="text-right">
                          <p className="text-white font-bold">{formatPrice(price)}</p>
                          {item.course.discountPrice && (
                            <p className="text-white/30 text-xs line-through">{formatPrice(item.course.price)}</p>
                          )}
                        </div>
                        <button onClick={() => removeItem(item.courseId)}
                          className="p-1.5 text-white/20 hover:text-rose-400 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="w-full lg:w-72 shrink-0">
                <div className="glass rounded-2xl p-6 space-y-4 sticky top-24">
                  <h2 className="text-white font-bold text-lg">Order Summary</h2>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-white/50">
                      <span>Original price</span>
                      <span>{formatPrice(originalTotal)}</span>
                    </div>
                    {savings > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount</span>
                        <span>- {formatPrice(savings)}</span>
                      </div>
                    )}
                    <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold text-base">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowConfirm(true)}
                    className="w-full py-3 bg-brand-gradient text-white font-bold rounded-xl text-sm shadow-glow-sm hover:shadow-glow-md transition-all flex items-center justify-center gap-2"
                  >
                    Proceed to Payment
                  </button>

                  <p className="text-xs text-white/25 text-center">30-day money-back guarantee</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

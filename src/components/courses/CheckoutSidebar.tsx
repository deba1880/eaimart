"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CheckCircle, Share2, BookOpen, Award, Smartphone, Infinity, Clock,
  ShoppingCart, Check, X, ShieldCheck, Loader2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import { formatPrice } from "@/lib/utils";
import type { Course } from "@prisma/client";

interface Props {
  course: Course;
}

const features = [
  { icon: Infinity, label: "Lifetime access" },
  { icon: Award, label: "Certificate of completion" },
  { icon: Smartphone, label: "Mobile & desktop access" },
  { icon: Clock, label: "Learn at your own pace" },
];

export default function CheckoutSidebar({ course }: Props) {
  const { data: session } = useSession();
  const router = useRouter();
  const [showConfirm, setShowConfirm] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [cartState, setCartState] = useState<"idle" | "loading" | "added">("idle");

  const price = (course.discountPrice ?? course.price);

  const handleEnroll = () => {
    if (!session) {
      router.push(`/login?callbackUrl=/courses/${(course as { category?: { slug?: string } }).category?.slug ?? ""}/${course.slug}`);
      return;
    }
    setShowConfirm(true);
  };

  const handleConfirmedPurchase = async () => {
    setPurchasing(true);
    try {
      const res = await fetch("/api/checkout/direct-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error ?? "Purchase failed");
      router.push(`/checkout/success?course=${encodeURIComponent(course.title)}&receipt=${data.receiptId}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong");
      setPurchasing(false);
      setShowConfirm(false);
    }
  };

  const handleAddToCart = async () => {
    if (!session) {
      router.push(`/login?callbackUrl=/courses/${(course as { category?: { slug?: string } }).category?.slug ?? ""}/${course.slug}`);
      return;
    }
    setCartState("loading");
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: course.id }),
    });
    if (res.ok) {
      setCartState("added");
    } else {
      const data = await res.json();
      setCartState("idle");
      if (res.status === 409) {
        router.push(data.error?.includes("enrolled") ? "/my-orders" : "/cart");
      } else {
        alert(data.error ?? "Could not add to cart");
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: course.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    }
  };

  return (
    <>
      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass rounded-2xl p-6 max-w-sm w-full border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-xl">Confirm Purchase</h2>
              <button onClick={() => setShowConfirm(false)} className="p-1 text-white/30 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="glass rounded-xl p-4 mb-4">
              <p className="text-white font-semibold text-sm leading-snug">{course.title}</p>
              <p className="text-white/40 text-xs mt-1">by {course.instructorName} · {course.level}</p>
            </div>

            <div className="space-y-1.5 text-sm mb-4">
              {course.discountPrice && (
                <div className="flex justify-between text-white/40">
                  <span>Original price</span>
                  <span className="line-through">{formatPrice(course.price)}</span>
                </div>
              )}
              {course.discountPrice && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>- {formatPrice(course.price - course.discountPrice)}</span>
                </div>
              )}
              <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold text-base">
                <span>Total</span>
                <span>{formatPrice(price)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/30 mb-5">
              <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
              30-day money-back guarantee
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
                {purchasing ? "Processing…" : "Confirm & Pay"}
              </button>
            </div>
          </div>
        </div>
      )}

      <GlassCard className="overflow-hidden" glow>
        {/* Thumbnail */}
        <div className="aspect-video relative bg-dark-600">
          {course.thumbnail ? (
            <Image src={course.thumbnail} alt={course.title} fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-brand-gradient opacity-20 flex items-center justify-center">
              <BookOpen size={36} className="text-white/30" />
            </div>
          )}
        </div>

        <div className="p-6 space-y-4">
          {/* Price */}
          <div>
            {course.discountPrice ? (
              <div className="flex items-end gap-3">
                <span className="text-3xl font-black text-white">{formatPrice(course.discountPrice)}</span>
                <span className="text-lg text-white/30 line-through mb-0.5">{formatPrice(course.price)}</span>
                <span className="text-sm text-rose-400 font-bold mb-0.5">
                  {Math.round(((course.price - course.discountPrice) / course.price) * 100)}% OFF
                </span>
              </div>
            ) : (
              <span className="text-3xl font-black text-white">{formatPrice(course.price)}</span>
            )}
            <p className="text-xs text-white/25 mt-1">One-time payment · Instant access</p>
          </div>

          {/* CTAs */}
          <Button size="lg" className="w-full" onClick={handleEnroll}>
            {session ? "Enroll Now" : "Sign In to Enroll"}
          </Button>

          <button
            onClick={cartState === "added" ? () => router.push("/cart") : handleAddToCart}
            disabled={cartState === "loading"}
            className="w-full flex items-center justify-center gap-2 py-2.5 border border-brand-500/40 text-brand-500 hover:bg-brand-500/10 rounded-xl text-sm font-semibold transition-all disabled:opacity-60"
          >
            {cartState === "loading" && <span className="w-3.5 h-3.5 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />}
            {cartState === "added" ? <Check size={14} /> : <ShoppingCart size={14} />}
            {cartState === "loading" ? "Adding…" : cartState === "added" ? "View Cart →" : "Add to Cart"}
          </button>

          {/* Features */}
          <div className="space-y-2.5 pt-2 border-t border-white/5">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/25">This course includes</p>
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm text-white/50">
                <Icon size={14} className="text-brand-500 shrink-0" />
                {label}
              </div>
            ))}
          </div>

          {/* Share */}
          <button onClick={handleShare}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-white/30 hover:text-white/60 transition-colors">
            <Share2 size={12} /> Share this course
          </button>

          {/* Guarantee */}
          <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
            <CheckCircle size={15} className="text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-xs text-white/40 leading-relaxed">
              <span className="text-white/60 font-semibold">30-Day Money-Back Guarantee.</span> Not happy? Get a full refund within 30 days.
            </p>
          </div>
        </div>
      </GlassCard>
    </>
  );
}

"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight, BookOpen, Package, Receipt } from "lucide-react";
import Button from "@/components/ui/Button";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

function SuccessContent() {
  const searchParams = useSearchParams();
  const courseName = searchParams.get("course");
  const isCart = searchParams.get("cart") === "1";
  const receiptId = searchParams.get("receipt");

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-lg w-full">
          {/* Success icon */}
          <div className="relative inline-flex mb-8">
            <div className="w-24 h-24 rounded-full bg-emerald-500/15 flex items-center justify-center">
              <CheckCircle size={48} className="text-emerald-400" />
            </div>
            <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse" />
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-white">Enrollment Successful!</h1>
          <p className="mt-4 text-white/50 leading-relaxed">
            {isCart
              ? "All courses from your cart have been enrolled. Start learning at your own pace!"
              : <>You&apos;re now enrolled in{" "}
                  <span className="text-white font-semibold">{decodeURIComponent(courseName ?? "your course")}</span>.
                  Start learning at your own pace!
                </>
            }
          </p>

          {/* Receipt */}
          {receiptId && (
            <div className="mt-6 glass rounded-2xl p-4 flex items-center gap-3 text-left">
              <Receipt size={18} className="text-brand-500 shrink-0" />
              <div>
                <p className="text-xs text-white/30 uppercase tracking-widest font-semibold">Receipt ID</p>
                <p className="text-white font-mono font-semibold text-sm mt-0.5">{receiptId}</p>
              </div>
            </div>
          )}

          <div className="mt-4 glass rounded-2xl p-6 text-left space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle size={15} className="text-emerald-400 shrink-0" />
              <span className="text-white/60">Payment confirmed · Receipt saved to your account</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle size={15} className="text-emerald-400 shrink-0" />
              <span className="text-white/60">Lifetime access to all course materials</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle size={15} className="text-emerald-400 shrink-0" />
              <span className="text-white/60">Certificate upon course completion</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/my-orders">
              <Button variant="outline" className="group">
                <Package size={16} />
                View My Orders
              </Button>
            </Link>
            <Link href="/courses">
              <Button className="group">
                <BookOpen size={16} />
                Browse More Courses
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}

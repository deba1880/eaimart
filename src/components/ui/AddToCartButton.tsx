"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Loader2 } from "lucide-react";

interface Props {
  courseId: string;
  courseSlug: string;
  categorySlug: string;
  className?: string;
  size?: "sm" | "md";
}

export default function AddToCartButton({ courseId, courseSlug, categorySlug, className = "", size = "md" }: Props) {
  const { data: session } = useSession();
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "added">("idle");

  const handleClick = async () => {
    if (!session) {
      router.push(`/login?callbackUrl=/courses/${categorySlug}/${courseSlug}`);
      return;
    }

    setState("loading");
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });

    if (res.ok) {
      setState("added");
      setTimeout(() => router.push("/cart"), 800);
    } else {
      const data = await res.json();
      if (res.status === 409 && data.error?.includes("enrolled")) {
        router.push("/my-orders");
      } else {
        setState("idle");
        alert(data.error ?? "Could not add to cart");
      }
    }
  };

  const base = size === "sm"
    ? "px-4 py-2 text-xs rounded-lg"
    : "px-5 py-2.5 text-sm rounded-xl";

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading" || state === "added"}
      className={`inline-flex items-center gap-2 font-semibold border border-brand-500 text-brand-500 hover:bg-brand-500/10 transition-all disabled:opacity-70 ${base} ${className}`}
    >
      {state === "loading" && <Loader2 size={14} className="animate-spin" />}
      {state === "added" && <Check size={14} />}
      {state === "idle" && <ShoppingCart size={14} />}
      {state === "loading" ? "Adding…" : state === "added" ? "Added!" : "Add to Cart"}
    </button>
  );
}

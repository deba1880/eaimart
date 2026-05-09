import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type CategoryColor =
  | "indigo"
  | "rose"
  | "amber"
  | "emerald"
  | "cyan"
  | "purple"
  | "default";

export const categoryColorMap: Record<string, CategoryColor> = {
  technology: "indigo",
  marketing: "rose",
  business: "amber",
  mechanical: "emerald",
  electrical: "cyan",
};

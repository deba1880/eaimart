import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md";
  showCount?: boolean;
  count?: number;
  className?: string;
}

export default function StarRating({ rating, max = 5, size = "sm", showCount, count, className }: StarRatingProps) {
  const iconSize = size === "sm" ? 12 : 16;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          width={iconSize}
          height={iconSize}
          className={i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-white/10 text-white/20"}
        />
      ))}
      {showCount && (
        <span className="text-xs text-white/50 ml-1">({count?.toLocaleString()})</span>
      )}
    </div>
  );
}

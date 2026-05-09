import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  color?: "indigo" | "rose" | "amber" | "emerald" | "cyan" | "purple" | "default";
  size?: "sm" | "md";
  className?: string;
}

const colorMap = {
  indigo: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/25",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
  purple: "bg-purple-500/15 text-purple-300 border-purple-500/25",
  default: "bg-white/10 text-white/60 border-white/15",
};

export default function Badge({ children, color = "default", size = "sm", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium border rounded-full",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3.5 py-1 text-sm",
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function GlassCard({ children, className, hover = false, glow = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl",
        hover && "glass-hover cursor-pointer",
        glow && "shadow-glow-sm hover:shadow-glow-md transition-shadow duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}

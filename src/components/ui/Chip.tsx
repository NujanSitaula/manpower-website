import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChipProps = {
  children: ReactNode;
  className?: string;
};

export function Chip({ children, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-[var(--radius-pill)] border border-white/25 bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur",
        className,
      )}
    >
      {children}
    </span>
  );
}

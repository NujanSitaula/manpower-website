import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur",
        className,
      )}
    >
      {children}
    </span>
  );
}

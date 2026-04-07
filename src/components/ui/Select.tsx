import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "w-full rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--color-primary)]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

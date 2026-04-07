import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none placeholder:text-slate-400 focus:border-[var(--color-primary)]",
        className,
      )}
      {...props}
    />
  );
}

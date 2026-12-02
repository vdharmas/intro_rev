import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { joinClassNames } from "@/lib/styles";

interface FieldProps {
  label: string;
  description?: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  label,
  description,
  error,
  hint,
  children,
  className,
}: FieldProps) {
  return (
    <label className={joinClassNames("block", className)}>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[0.74rem] font-bold tracking-[0.02em] text-ink">
          {label}
        </span>
        {hint ? (
          <span className="text-[0.65rem] font-medium text-muted">{hint}</span>
        ) : null}
      </span>
      {description ? (
        <span className="mt-1 block text-[0.72rem] leading-5 text-muted">
          {description}
        </span>
      ) : null}
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span className="mt-1.5 block text-[0.7rem] font-semibold text-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}

const fieldClassNames =
  "w-full rounded-xl border border-line bg-white/80 px-4 text-[0.9rem] text-ink shadow-none outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted/60 hover:border-ink/20 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10";

export function Input({
  className,
  ...restProps
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={joinClassNames(fieldClassNames, "h-11", className)}
      {...restProps}
    />
  );
}

export function Textarea({
  className,
  rows = 4,
  ...restProps
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={joinClassNames(fieldClassNames, "min-h-24 py-3 leading-6", className)}
      {...restProps}
    />
  );
}

export function Select({
  className,
  children,
  ...restProps
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={joinClassNames(fieldClassNames, "h-11", className)}
      {...restProps}
    >
      {children}
    </select>
  );
}

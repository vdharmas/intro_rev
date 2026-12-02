import type { InputHTMLAttributes, ReactNode } from "react";
import { joinClassNames } from "@/lib/styles";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  description?: string;
}

export function Checkbox({
  label,
  description,
  className,
  ...restProps
}: CheckboxProps) {
  return (
    <label
      className={joinClassNames(
        "flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white/65 p-3.5",
        className,
      )}
    >
      <input
        type="checkbox"
        className="checkbox checkbox-primary checkbox-sm mt-0.5 rounded-md"
        {...restProps}
      />
      <span>
        <span className="block text-[0.76rem] font-bold text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[0.7rem] leading-5 text-muted">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

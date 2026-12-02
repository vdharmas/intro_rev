import type {
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";
import Link from "next/link";
import { joinClassNames } from "@/lib/styles";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "default" | "small" | "icon";

const variantClassNames: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-neutral text-neutral-content hover:bg-primary",
  secondary:
    "border-line bg-surface text-ink hover:border-primary/30 hover:bg-primary/5 hover:text-primary",
  ghost:
    "border-transparent bg-transparent text-muted hover:bg-ink/5 hover:text-ink",
  danger:
    "border-error/20 bg-error/5 text-error hover:border-error hover:bg-error hover:text-white",
};

const sizeClassNames: Record<ButtonSize, string> = {
  default: "h-11 min-h-11 px-5 text-[0.72rem]",
  small: "h-9 min-h-9 px-3.5 text-[0.66rem]",
  icon: "h-10 min-h-10 w-10 px-0",
};

export function getButtonClassNames(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
): string {
  return joinClassNames(
    "btn rounded-full border font-sans font-bold tracking-[0.05em] shadow-none transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
    variantClassNames[variant],
    sizeClassNames[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  type = "button",
  ...restProps
}: ButtonProps) {
  return (
    <button
      className={getButtonClassNames(variant, size, className)}
      type={type}
      {...restProps}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  size = "default",
  href,
  ...restProps
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClassNames(variant, size, className)}
      {...restProps}
    >
      {children}
    </Link>
  );
}

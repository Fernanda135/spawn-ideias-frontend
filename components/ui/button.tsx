import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-brand-primary text-text-on-brand hover:bg-brand-primary-hover",
  accent: "bg-accent-lime text-accent-on-lime hover:brightness-95",
  outline:
    "border border-border-strong bg-surface-default text-text-primary hover:bg-surface-subtle",
  soft: "bg-brand-soft text-brand-on-soft hover:brightness-95",
  ghost: "text-text-secondary hover:bg-surface-subtle",
  // O vermelho é fixo: no tema escuro, feedback-danger é claro demais para texto branco.
  danger: "bg-[#c2372b] text-text-on-brand hover:brightness-90",
};

const SIZES = {
  md: "type-label min-h-10.5 gap-2.5 px-4.5 [&_svg]:size-4",
  sm: "type-meta min-h-8 gap-2.5 px-3.5 [&_svg]:size-4",
};

type ButtonStyle = {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
};

/** Para dar aparência de botão a um <Link>. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: ButtonStyle = {}) {
  return `inline-flex cursor-pointer items-center justify-center rounded-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyle) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}

import type { ComponentProps } from "react";

type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> & {
  /** Nome lido pelos leitores de tela, já que o botão só tem ícone. */
  label: string;
  filled?: boolean;
};

export function IconButton({
  label,
  filled = false,
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={`inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border-strong text-text-secondary transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary [&_svg]:size-4.5 ${filled ? "bg-surface-subtle" : "bg-surface-default"} ${className}`}
      {...props}
    />
  );
}

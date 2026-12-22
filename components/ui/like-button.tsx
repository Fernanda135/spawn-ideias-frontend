"use client";

import { useState } from "react";
import { formatNumber } from "@/lib/format";

const STYLES = {
  plain: { base: "min-h-6", on: "", off: "" },
  pill: {
    base: "min-h-7.5 rounded-lg px-2.5",
    on: "bg-brand-soft",
    off: "bg-surface-subtle",
  },
  // Pílula em espaço estreito e simples no largo, conforme o @container pai.
  responsive: {
    base: "min-h-7.5 rounded-lg px-2.5 @xl:min-h-6 @xl:bg-transparent @xl:px-0",
    on: "bg-brand-soft",
    off: "bg-surface-subtle",
  },
};

type LikeButtonProps = {
  /** Total de curtidas, já contando a da própria pessoa se `initialLiked`. */
  initialCount: number;
  initialLiked?: boolean;
  variant?: keyof typeof STYLES;
  onChange?: (liked: boolean) => void;
};

export function LikeButton({
  initialCount,
  initialLiked = false,
  variant = "plain",
  onChange,
}: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const count = initialCount + Number(liked) - Number(initialLiked);
  const style = STYLES[variant];

  function toggle() {
    setLiked(!liked);
    onChange?.(!liked);
  }

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={`Curtir, ${formatNumber(count)}`}
      onClick={toggle}
      className={`type-meta inline-flex cursor-pointer items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${style.base} ${liked ? `text-brand-link ${style.on}` : `text-text-secondary ${style.off}`}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 14 12"
        shapeRendering="crispEdges"
        className={`h-3 w-3.5 ${liked ? "" : "text-text-tertiary"}`}
      >
        <path
          fill="currentColor"
          d="M1 0h4v1h1v1h2V1h1V0h4v1h1v5h-1v1h-1v1h-1v1h-1v1H9v1H8v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V1h1z"
        />
      </svg>
      {formatNumber(count)}
    </button>
  );
}

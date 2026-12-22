import type { AvatarTone, Person } from "@/lib/types";

const TONES: Record<AvatarTone, string> = {
  brand: "bg-brand-soft text-brand-on-soft",
  mint: "bg-avatar-mint text-text-primary",
  lavender: "bg-avatar-lavender text-text-primary",
  peach: "bg-avatar-peach text-text-primary",
  sky: "bg-avatar-sky text-text-primary",
  sand: "bg-avatar-sand text-text-primary",
  coral: "bg-avatar-coral text-text-primary",
  blue: "bg-avatar-blue text-text-primary",
  apricot: "bg-avatar-apricot text-text-primary",
  gray: "bg-avatar-gray text-text-primary",
};

const SIZES = {
  xs: { box: "size-6 text-[0.5625rem]", square: "rounded-md" },
  sm: { box: "size-8 text-[0.6875rem]", square: "rounded-lg" },
  md: { box: "size-12 text-[1.0625rem]", square: "rounded-xl" },
  lg: { box: "size-24 text-4xl", square: "rounded-3xl" },
};

type AvatarProps = {
  person: Person;
  size?: keyof typeof SIZES;
  /** Jogadores usam círculo; desenvolvedores, quadrado. */
  shape?: "circle" | "square";
};

/** Decorativo: use sempre perto do nome da pessoa. */
export function Avatar({ person, size = "sm", shape = "circle" }: AvatarProps) {
  const { box, square } = SIZES[size];
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center font-bold ${box} ${shape === "circle" ? "rounded-full" : square} ${TONES[person.tone ?? "brand"]}`}
    >
      {person.initials}
    </span>
  );
}

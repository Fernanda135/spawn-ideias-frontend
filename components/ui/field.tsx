import { CircleAlert } from "lucide-react";
import { useId } from "react";
import type { ReactNode } from "react";

export type FieldProps = {
  label: string;
  optional?: boolean;
  /** Texto curto ao lado do rótulo, como "Do jogo que você imagina". */
  note?: string;
  hint?: string;
  error?: string;
};

export type ControlProps = {
  id: string;
  className: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

const CONTROL_CLASSES =
  "w-full min-h-12 rounded-[10px] border border-border-strong bg-surface-default px-3.5 text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:ring-inset aria-invalid:border-feedback-danger aria-invalid:ring-1 aria-invalid:ring-feedback-danger aria-invalid:ring-inset disabled:opacity-60 max-sm:text-base";

export function Field({
  label,
  optional,
  note,
  hint,
  error,
  children,
}: FieldProps & { children: (control: ControlProps) => ReactNode }) {
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="type-label">
        {label}
        {optional && (
          <span className="type-meta ml-2 text-text-tertiary">Opcional</span>
        )}
        {note && (
          <span className="type-caption ml-2 text-text-tertiary">{note}</span>
        )}
      </label>
      {children({
        id,
        className: CONTROL_CLASSES,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error || hint ? messageId : undefined,
      })}
      {error ? (
        <p
          id={messageId}
          className="type-meta flex items-center gap-1.5 text-feedback-danger"
        >
          <CircleAlert aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="type-meta text-text-secondary">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

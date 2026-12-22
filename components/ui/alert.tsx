import { CircleAlert, CircleCheck } from "lucide-react";
import type { ReactNode } from "react";

type AlertProps = { tone: "success" | "danger"; children: ReactNode };

export function Alert({ tone, children }: AlertProps) {
  const isDanger = tone === "danger";
  const Icon = isDanger ? CircleAlert : CircleCheck;
  return (
    <div
      role={isDanger ? "alert" : "status"}
      className={`type-meta flex items-center gap-2.5 rounded-[10px] px-3.5 py-3 ${isDanger ? "bg-feedback-danger-bg text-feedback-danger" : "bg-feedback-success-bg text-feedback-success"}`}
    >
      <Icon aria-hidden className="size-4.5 shrink-0" />
      {children}
    </div>
  );
}

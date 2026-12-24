import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: { text: string; label: string; href: Route };
};

/** Card comum às telas de entrar, cadastro e recuperação de senha. */
export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <>
      <div className="sm:rounded-2xl sm:border sm:border-border-default sm:bg-surface-default sm:p-7">
        <h1 className="type-large sm:text-center">{title}</h1>
        <p className="mt-2 mb-6 text-text-secondary sm:text-center">
          {subtitle}
        </p>
        {children}
      </div>
      <p className="mt-6 text-center text-text-secondary">
        {footer.text}{" "}
        <Link
          href={footer.href}
          className="type-label text-brand-link underline-offset-4 hover:underline"
        >
          {footer.label}
        </Link>
      </p>
    </>
  );
}

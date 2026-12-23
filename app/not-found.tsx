import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Mascot } from "@/components/ui/logo";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Página não encontrada | Spawn Ideias" };

export default function NotFound() {
  return (
    <main className="bg-auth relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center text-text-on-brand">
      <div aria-hidden className="bg-auth-grid absolute inset-0" />
      <div className="relative flex max-w-md flex-col items-center">
        <p className="font-heading text-8xl leading-none font-extrabold text-accent-lime lg:text-9xl">
          <span className="sr-only">404</span>
          <span aria-hidden className="flex items-baseline gap-[0.08em]">
            4
            <Mascot className="h-[0.72em] w-auto" />
            4
          </span>
        </p>
        <h1 className="type-display-small lg:type-display mt-6 text-balance">
          Essa fase não existe.
        </h1>
        <p className="type-lead mt-4 text-balance text-navigation-text">
          O endereço pode estar errado ou a página foi removida.
        </p>
        <Link
          href={ROUTES.home}
          className={buttonClasses({ variant: "accent", className: "mt-10" })}
        >
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}

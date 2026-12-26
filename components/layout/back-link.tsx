"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";

// Quantas páginas do app foram abertas nesta aba sem recarregar. Fica no
// módulo, que sobrevive às navegações do app (só recarregar zera).
let pagesSeen = 0;

function PageCounter() {
  const pathname = usePathname();
  useEffect(() => {
    pagesSeen += 1;
  }, [pathname]);
  return null;
}

/** Vai no layout: conta as páginas abertas, para o BackLink saber se pode voltar. */
export function NavigationHistory() {
  // Suspense porque usePathname espera o caminho em rotas dinâmicas.
  return (
    <Suspense fallback={null}>
      <PageCounter />
    </Suspense>
  );
}

type BackLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  /** Para onde ir quando a página foi aberta direto, sem página anterior no app. */
  fallbackHref: string;
};

/** Volta para a página anterior do app; sem ela, vai para fallbackHref. */
export function BackLink({ fallbackHref, onClick, ...props }: BackLinkProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    // Ctrl/Cmd+clique abre o endereço de reserva em outra aba, como um link.
    if (event.metaKey || event.ctrlKey || event.shiftKey || pagesSeen < 2) {
      return;
    }
    event.preventDefault();
    router.back();
  }

  return <Link {...props} href={fallbackHref} onClick={handleClick} />;
}

/** "← Voltar" no topo da página, só no desktop (no celular a barra já volta). */
export function PageBackLink({
  fallbackHref,
  children,
}: {
  fallbackHref: string;
  children: ReactNode;
}) {
  return (
    <BackLink
      fallbackHref={fallbackHref}
      className="type-meta mb-4 inline-flex w-fit items-center gap-1.5 rounded-sm text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-brand-primary max-lg:hidden"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {children}
    </BackLink>
  );
}

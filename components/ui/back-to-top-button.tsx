"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Aparece depois de rolar uma tela inteira.
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function backToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // O botão some no topo; o foco vai para o conteúdo para quem usa teclado
    // não ficar perdido.
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={backToTop}
      aria-label="Voltar ao topo"
      // invisible tira o botão do Tab enquanto está escondido.
      className={`fixed right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-30 flex size-12 cursor-pointer items-center justify-center rounded-full bg-brand-primary text-text-on-brand shadow-lg transition hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:transition-none lg:right-8 lg:bottom-8 ${visible ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}

"use client";

import { CircleCheck, CircleAlert } from "lucide-react";
import { usePathname } from "next/navigation";
import { Suspense, useEffect } from "react";
import { Toaster as SonnerToaster, toast } from "sonner";
import { isToastKey, TOAST_COOKIE, TOAST_MESSAGES } from "@/lib/toasts";

/** Onde os avisos aparecem: embaixo à direita no desktop e, no celular,
 * embaixo no meio, acima da navegação inferior. */
export function Toaster() {
  return (
    <>
      <SonnerToaster
        position="bottom-right"
        offset={24}
        mobileOffset={{ bottom: 88, left: 16, right: 16 }}
        duration={4000}
        containerAriaLabel="Avisos"
        icons={{
          success: <CircleCheck aria-hidden className="size-5" />,
          error: <CircleAlert aria-hidden className="size-5" />,
        }}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              "type-label flex w-full items-center gap-3 rounded-xl border border-border-default bg-surface-default px-4 py-3 text-text-primary shadow-lg sm:w-[356px]",
            icon: "flex shrink-0",
            success: "[&_[data-icon]]:text-feedback-success",
            error: "[&_[data-icon]]:text-feedback-danger",
          },
        }}
      />
      {/* usePathname pede Suspense nas páginas dinâmicas. */}
      <Suspense fallback={null}>
        <PendingToast />
      </Suspense>
    </>
  );
}

/** Mostra o aviso que uma ação no servidor deixou no cookie (ver
 * lib/flash-toast.ts) e apaga o cookie. Confere a cada troca de página,
 * porque o layout não é montado de novo depois do redirect. */
function PendingToast() {
  const pathname = usePathname();

  useEffect(() => {
    const prefix = `${TOAST_COOKIE}=`;
    const value = document.cookie
      .split("; ")
      .find((item) => item.startsWith(prefix))
      ?.slice(prefix.length);
    if (!value) return;
    document.cookie = `${TOAST_COOKIE}=; Max-Age=0; path=/`;
    if (isToastKey(value)) toast.success(TOAST_MESSAGES[value]);
  }, [pathname]);

  return null;
}

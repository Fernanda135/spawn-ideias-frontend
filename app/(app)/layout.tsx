import type { ReactNode } from "react";
import { NavigationHistory } from "@/components/layout/back-link";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileTopBar, TopBar } from "@/components/layout/top-bar";
import { Toaster } from "@/components/ui/toaster";
import { CURRENT_USER, FOLLOWING } from "@/lib/mock-data";

// Moldura das telas logadas: barra lateral e superior no desktop,
// barra superior e navegação inferior no celular. No celular, uma página com
// <OwnMobileBars top /> usa a própria barra do topo, e uma com
// <OwnMobileBars bottom /> usa o próprio rodapé no lugar da navegação.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="group/app flex min-h-dvh">
      <NavigationHistory />
      <div className="sticky top-0 h-dvh max-lg:hidden">
        <Sidebar role={CURRENT_USER.role} following={FOLLOWING} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-20">
          <div className="group-has-data-own-mobile-top-bar/app:hidden lg:hidden">
            <MobileTopBar />
          </div>
          <div className="max-lg:hidden">
            <TopBar user={CURRENT_USER} />
          </div>
        </div>
        {/* tabIndex -1: recebe o foco do "Voltar ao topo". */}
        <main tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <div className="sticky bottom-0 z-20 group-has-data-own-mobile-bottom-bar/app:hidden lg:hidden">
          <BottomNavigation role={CURRENT_USER.role} />
        </div>
        <Toaster />
      </div>
    </div>
  );
}

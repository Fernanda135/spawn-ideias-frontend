import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { PageLoader } from "@/components/ui/page-loader";

type DetailPageFallbackProps = {
  /** Título genérico da barra do celular enquanto o nome não chega. */
  title: string;
  backHref: string;
  backLabel: string;
  /** Para a página que também usa o próprio rodapé no celular. */
  ownBottomBar?: boolean;
};

/** Moldura de uma página de detalhes enquanto o conteúdo, que depende do id
 * na URL, carrega. Fica fora do conteúdo para a navegação ser instantânea:
 * o Next mostra isto na hora e o conteúdo chega em seguida. */
export function DetailPageFallback({
  title,
  backHref,
  backLabel,
  ownBottomBar = false,
}: DetailPageFallbackProps) {
  return (
    <div
      data-own-mobile-top-bar
      data-own-mobile-bottom-bar={ownBottomBar ? "" : undefined}
      className="mx-auto w-full max-w-6xl lg:p-6"
    >
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar title={title} titleAs="p" backHref={backHref} />
      </div>
      <PageBackLink fallbackHref={backHref}>{backLabel}</PageBackLink>
      <PageLoader />
    </div>
  );
}

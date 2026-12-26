import { BanterLoader } from "./banter-loader";

/** Loader de página inteira (loading.tsx e fallbacks de Suspense). */
export function PageLoader() {
  return (
    <div className="flex min-h-[60dvh] items-center justify-center">
      <BanterLoader />
    </div>
  );
}

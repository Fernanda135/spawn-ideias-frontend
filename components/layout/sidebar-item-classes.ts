// Fora de nav-link.tsx porque constantes de um arquivo "use client" não chegam
// como texto aos componentes de servidor.
export const SIDEBAR_ITEM_CLASSES =
  "type-label flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-navigation-text hover:bg-navigation-active-bg focus-visible:outline-2 focus-visible:outline-accent-lime aria-[current=page]:bg-navigation-active-bg aria-[current=page]:text-navigation-active-text [&_svg]:size-4.5";

"use client";

const TOP = "data-own-mobile-top-bar";
const BOTTOM = "data-own-mobile-bottom-bar";

// Avisa o layout que esta página usa a própria barra do topo (top) e/ou o
// próprio rodapé (bottom) no celular. O layout esconde os padrões com :has().
//
// Com cacheComponents, a página anterior não sai do documento: o Next só a
// esconde (Activity). Por isso a marcação é tirada quando a página fica
// escondida e volta quando ela reaparece; assim ela não esconde a barra da
// página que está na tela.
export function OwnMobileBars({
  top = false,
  bottom = false,
}: {
  top?: boolean;
  bottom?: boolean;
}) {
  const attributes = [top && TOP, bottom && BOTTOM].filter(
    (name): name is string => Boolean(name),
  );

  return (
    <span
      hidden
      {...Object.fromEntries(attributes.map((name) => [name, ""]))}
      ref={(element) => {
        if (!element) return;
        attributes.forEach((name) => element.setAttribute(name, ""));
        return () =>
          attributes.forEach((name) => element.removeAttribute(name));
      }}
    />
  );
}

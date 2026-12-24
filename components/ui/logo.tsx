// Mascote da marca, desenhado numa grade de 128×128.
const MASCOT_PATH =
  "M30.47 104.24h13.39v13.39H30.47zm53.57 0h13.39v13.39H84.04z" +
  "M30.48 10.51h13.39V23.9H30.48zm53.56 0h13.39V23.9H84.04z" +
  "M97.46 64.08V37.3H84.04V23.9H70.65v13.4H57.26V23.9H43.87v13.4H30.48v26.78H17.09v13.39h13.39v13.4h13.39v13.38h13.39V90.87h13.39v13.38h13.39V90.87h13.42v-13.4h13.37V64.08zm-40.21 0H43.86V50.69h13.39zm26.78 0H70.64V50.69h13.39z" +
  "M110.82 37.29h13.4v26.8h-13.4zM3.7 37.28h13.4v26.8H3.7z";
// Área ocupada pelo desenho dentro da grade (x, y, largura, altura).
const MASCOT_BOX = "3.7 10.51 120.52 107.12";

const LETTER_S =
  "M19 6h-5V4H5v3h11a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3v-3h5v2h9v-3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3z";
const LETTER_A =
  "M9 0h5.500L23 18h-6l-1.700-3.500H7.200L5.500 18H0zM11.500 6.200L9 11h5z";
const LETTER_I = "M0 0h5.500v18H0z";

// Posição de cada letra no desenho original da marca.
const WORDMARK = [
  { x: 60, y: 1, d: LETTER_S },
  { x: 82, y: 1, d: "M0 0h16a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5.500v5H0zM5.500 4v5H14V4z" },
  { x: 101, y: 1, d: LETTER_A },
  { x: 123, y: 1, d: "M0 0h6l3.700 10L12 0h4l2.700 10L21.700 0h5.700l-5.700 18h-5.200L14 8l-3 10H5.800z" },
  { x: 152.300, y: 1, d: "M0 0h4.700l10 10V0H20v18h-4.300L5.300 8v10H0z" },
  { x: 61, y: 28, d: LETTER_I },
  { x: 72, y: 28, d: "M0 0h13a8 8 0 0 1 8 8v2a8 8 0 0 1-8 8H0zM6 4.300v9.400h6a4 4 0 0 0 4-4V8.300a4 4 0 0 0-4-4z" },
  { x: 97, y: 28, d: "M0 0h18v4.400H6V7h7v4H6v2.800h12V18H0z" },
  { x: 120, y: 28, d: LETTER_I },
  { x: 129, y: 28, d: LETTER_A },
  { x: 154, y: 28, d: LETTER_S },
];

/** Só o mascote da marca, sempre verde-limão. É decorativo: fica oculto para leitores de tela. */
export function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={MASCOT_BOX}
      aria-hidden
      className={className}
    >
      <path d={MASCOT_PATH} className="fill-accent-lime" fillRule="evenodd" shapeRendering="crispEdges" />
    </svg>
  );
}

/** O nome herda a cor do texto; o mascote é sempre verde-limão. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 173 47"
      role="img"
      aria-label="Spawn Ideias"
      className={className}
    >
      <path
        d={MASCOT_PATH}
        className="fill-accent-lime"
        fillRule="evenodd"
        transform="translate(-1.44 -1.5) scale(0.39)"
        shapeRendering="crispEdges"
      />
      {WORDMARK.map(({ x, y, d }) => (
        <path
          key={`${x}-${y}`}
          d={d}
          transform={`translate(${x} ${y})`}
          fill="currentColor"
          fillRule="evenodd"
        />
      ))}
    </svg>
  );
}

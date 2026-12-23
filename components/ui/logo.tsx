const PIXEL = 5.24;
const MASCOT = [
  "..#...#..",
  "...#.#...",
  "#.#####.#",
  "#.#.#.#.#",
  ".#######.",
  "..#####..",
  "...#.#...",
  "..#...#..",
];

const MASCOT_PATH = MASCOT.flatMap((row, y) =>
  [...row.matchAll(/#+/g)].map(
    ({ 0: run, index }) =>
      `M${(index * PIXEL).toFixed(2)} ${(y * PIXEL).toFixed(2)}h${(run.length * PIXEL).toFixed(2)}v${PIXEL}h${(-run.length * PIXEL).toFixed(2)}z`,
  ),
).join("");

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
      viewBox={`0 0 ${MASCOT[0].length * PIXEL} ${MASCOT.length * PIXEL}`}
      aria-hidden
      className={className}
    >
      <path d={MASCOT_PATH} className="fill-accent-lime" shapeRendering="crispEdges" />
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
        transform="translate(0 2)"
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

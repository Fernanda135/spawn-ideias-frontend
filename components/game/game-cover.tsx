import { Gamepad2 } from "lucide-react";
import Image from "next/image";

type GameCoverProps = {
  src?: string;
  /** Largura em que a capa aparece, para o next/image escolher o tamanho. */
  sizes: string;
  /** Tamanho e cantos da capa. */
  className: string;
};

/** Capa do jogo, ou um ícone quando o jogo não tem capa. */
export function GameCover({ src, sizes, className }: GameCoverProps) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden bg-surface-muted ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          // Capas escolhidas agora no aparelho (blob:) não passam pelo otimizador.
          unoptimized={src.startsWith("blob:")}
          className="object-cover"
        />
      ) : (
        <Gamepad2
          aria-hidden
          className="absolute inset-0 m-auto size-1/2 max-w-8 text-text-tertiary"
        />
      )}
    </span>
  );
}

"use client";

import { Upload } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { DragEvent } from "react";
import { COVER_TYPES, MAX_COVER_BYTES, MAX_COVER_MB } from "@/lib/games";
import { GameCover } from "./game-cover";

const FORMAT_HINT = `Formato retrato 3:4, até ${MAX_COVER_MB} MB`;

type GameCoverFieldProps = {
  /** Capa atual, na edição. */
  initialUrl?: string;
  initialFileName?: string;
  error?: string;
  /** Avisa a prévia: o endereço da capa escolhida, ou nada sem capa. */
  onChange: (url: string | undefined) => void;
};

/**
 * Capa do jogo com miniatura. Envia o arquivo em "cover" e, ao remover a capa
 * atual, removeCover=1.
 */
export function GameCoverField({
  initialUrl,
  initialFileName,
  error: serverError,
  onChange,
}: GameCoverFieldProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const messageId = `${id}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(initialUrl);
  const [fileName, setFileName] = useState(initialUrl ? initialFileName : undefined);
  const [removed, setRemoved] = useState(false);
  const [localError, setLocalError] = useState<string>();

  // O erro do servidor some quando outra imagem é escolhida, até o próximo envio.
  const [showServerError, setShowServerError] = useState(true);
  const [lastServerError, setLastServerError] = useState(serverError);
  if (serverError !== lastServerError) {
    setLastServerError(serverError);
    setShowServerError(true);
  }
  const error = localError ?? (showServerError ? serverError : undefined);

  // A prévia de um arquivo escolhido é um endereço blob: que precisa ser solto.
  useEffect(() => {
    if (!preview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function choose(file: File | undefined) {
    const input = inputRef.current;
    if (!file || !input) return;
    setShowServerError(false);
    if (!COVER_TYPES.includes(file.type) || file.size > MAX_COVER_BYTES) {
      setLocalError(
        COVER_TYPES.includes(file.type)
          ? `A imagem passa de ${MAX_COVER_MB} MB. Escolha uma menor.`
          : "Escolha uma imagem PNG ou JPG.",
      );
      input.value = "";
      return;
    }
    const url = URL.createObjectURL(file);
    setLocalError(undefined);
    setRemoved(false);
    setPreview(url);
    setFileName(file.name);
    onChange(url);
  }

  function remove() {
    if (inputRef.current) inputRef.current.value = "";
    setPreview(undefined);
    setFileName(undefined);
    setRemoved(true);
    setLocalError(undefined);
    setShowServerError(false);
    onChange(undefined);
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    const input = inputRef.current;
    const { files } = event.dataTransfer;
    if (!input || files.length === 0) return;
    input.files = files;
    choose(files[0]);
  }

  const linkClasses =
    "cursor-pointer rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary";

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="type-label">
        Imagem de capa
      </span>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className={`rounded-xl border border-dashed has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary ${error ? "border-feedback-danger" : "border-border-strong"}`}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          name="cover"
          aria-labelledby={labelId}
          aria-describedby={messageId}
          aria-invalid={error ? true : undefined}
          accept={COVER_TYPES.join(",")}
          onChange={(event) => choose(event.target.files?.[0])}
          className="sr-only"
        />
        {preview ? (
          <div className="flex items-center gap-3.5 p-2.5">
            <GameCover src={preview} sizes="42px" className="aspect-3/4 w-10.5 rounded-md" />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="type-label truncate">{fileName ?? "Capa atual"}</span>
              <Message id={messageId} error={error} />
              <div className="type-meta flex gap-3">
                <label htmlFor={id} className={`${linkClasses} text-brand-link`}>
                  Trocar imagem
                </label>
                <button
                  type="button"
                  onClick={remove}
                  className={`${linkClasses} text-feedback-danger`}
                >
                  Remover
                </button>
              </div>
            </div>
          </div>
        ) : (
          <label
            htmlFor={id}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-xl p-5 text-center hover:bg-surface-subtle"
          >
            <span className="flex size-10 items-center justify-center rounded-[10px] bg-brand-soft text-brand-link">
              <Upload aria-hidden className="size-4.5" />
            </span>
            <span className="type-meta text-text-secondary">
              Arraste e solte uma imagem ou{" "}
              <span className="text-brand-link">escolha um arquivo</span>
            </span>
            <Message id={messageId} error={error} />
          </label>
        )}
      </div>
      {removed && initialUrl && <input type="hidden" name="removeCover" value="1" />}
    </div>
  );
}

function Message({ id, error }: { id: string; error?: string }) {
  return (
    <span
      id={id}
      role="status"
      className={`type-caption ${error ? "text-feedback-danger" : "text-text-tertiary"}`}
    >
      {error ?? FORMAT_HINT}
    </span>
  );
}

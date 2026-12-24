"use client";

import { Upload } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { DragEvent } from "react";

const ACCEPTED_TYPES = ["image/png", "image/jpeg"];
const MAX_BYTES = 2 * 1024 * 1024;

type UploadFieldProps = {
  name: string;
  label: string;
  optional?: boolean;
  /** Erro vindo de fora, como a validação do servidor. */
  error?: string;
  onChange?: (file: File | null) => void;
};

export function UploadField({
  name,
  label,
  optional,
  error: externalError,
  onChange,
}: UploadFieldProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const messageId = `${id}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>();
  const [localError, setError] = useState<string>();
  // Escolher outro arquivo some com o erro do servidor.
  const [showExternal, setShowExternal] = useState(true);
  const [lastExternal, setLastExternal] = useState(externalError);
  if (externalError !== lastExternal) {
    setLastExternal(externalError);
    setShowExternal(true);
  }
  const error = localError ?? (showExternal ? externalError : undefined);

  // Quando o formulário é limpo (o React faz isso depois de cada envio), o
  // arquivo some do campo; o nome mostrado precisa sumir junto.
  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;
    function handleReset() {
      setFileName(undefined);
      setError(undefined);
    }
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, []);

  function handleFiles(files: FileList | null) {
    const file = files?.[0] ?? null;
    let problem: string | undefined;
    if (file && !ACCEPTED_TYPES.includes(file.type)) {
      problem = "Escolha uma imagem PNG ou JPG.";
    } else if (file && file.size > MAX_BYTES) {
      problem = "A imagem passa de 2 MB. Escolha uma menor.";
    }

    const input = inputRef.current;
    if (problem && input) input.value = "";
    setError(problem);
    setShowExternal(false);
    setFileName(problem ? undefined : file?.name);
    onChange?.(problem ? null : file);
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    const { files } = event.dataTransfer;
    if (files.length === 0 || !inputRef.current) return;
    inputRef.current.files = files;
    handleFiles(files);
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="type-label">
        {label}
        {optional && (
          <span className="type-meta ml-2 text-text-tertiary">Opcional</span>
        )}
      </span>
      <label
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed p-5 text-center hover:bg-surface-subtle has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary ${error ? "border-feedback-danger" : "border-border-strong"}`}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          aria-labelledby={labelId}
          aria-describedby={messageId}
          aria-invalid={error ? true : undefined}
          accept={ACCEPTED_TYPES.join(",")}
          onChange={(event) => handleFiles(event.target.files)}
          className="sr-only"
        />
        <span className="flex size-10 items-center justify-center rounded-[10px] bg-brand-soft text-brand-link">
          <Upload aria-hidden className="size-4.5" />
        </span>
        <span className="type-meta max-w-full wrap-anywhere text-text-secondary">
          {fileName ?? (
            <>
              Arraste e solte uma imagem ou{" "}
              <span className="text-brand-link">escolha um arquivo</span>
            </>
          )}
        </span>
        <span
          id={messageId}
          role="status"
          className={`type-caption ${error ? "text-feedback-danger" : "text-text-tertiary"}`}
        >
          {error ?? "PNG ou JPG, até 2 MB"}
        </span>
      </label>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import type { Person } from "@/lib/types";

const ACCEPTED_TYPES = ["image/png", "image/jpeg"];
const MAX_BYTES = 2 * 1024 * 1024;

type ProfilePhotoFieldProps = {
  person: Person;
  /** Foto atual da conta, se houver. */
  photoUrl?: string;
  error?: string;
};

/**
 * Foto de perfil com prévia. Envia o arquivo em "photo" e, ao remover a foto
 * atual, removePhoto=1.
 */
export function ProfilePhotoField({ person, photoUrl, error: serverError }: ProfilePhotoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(photoUrl);
  const [removed, setRemoved] = useState(false);
  const [error, setError] = useState<string>();

  // A prévia de um arquivo escolhido é um endereço blob: que precisa ser solto.
  useEffect(() => {
    if (!preview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function choose(file: File | undefined) {
    const input = inputRef.current;
    if (!file || !input) return;
    if (!ACCEPTED_TYPES.includes(file.type) || file.size > MAX_BYTES) {
      setError("Escolha uma imagem PNG ou JPG de até 2 MB.");
      input.value = "";
      return;
    }
    setError(undefined);
    setRemoved(false);
    setPreview(URL.createObjectURL(file));
  }

  function remove() {
    if (inputRef.current) inputRef.current.value = "";
    setPreview(undefined);
    setRemoved(true);
    setError(undefined);
  }

  const message = error ?? serverError;

  return (
    <div className="flex items-center gap-4">
      {preview ? (
        <Image
          src={preview}
          alt="Prévia da foto de perfil"
          width={48}
          height={48}
          unoptimized={preview.startsWith("blob:")}
          className="size-12 rounded-xl object-cover"
        />
      ) : (
        <Avatar person={person} size="md" shape="square" />
      )}
      <div className="flex flex-col gap-0.5">
        <span className="type-label">Foto de perfil</span>
        <div className="type-meta flex gap-3">
          <label className="cursor-pointer rounded-sm text-brand-link hover:underline has-focus-visible:outline-2 has-focus-visible:outline-brand-primary">
            {preview ? "Trocar imagem" : "Escolher imagem"}
            <input
              ref={inputRef}
              type="file"
              name="photo"
              accept={ACCEPTED_TYPES.join(",")}
              onChange={(event) => choose(event.target.files?.[0])}
              aria-invalid={message ? true : undefined}
              className="sr-only"
            />
          </label>
          {preview && (
            <button
              type="button"
              onClick={remove}
              className="cursor-pointer rounded-sm text-feedback-danger hover:underline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              Remover
            </button>
          )}
        </div>
        {message ? (
          <p role="alert" className="type-caption text-feedback-danger">
            {message}
          </p>
        ) : (
          <p className="type-caption text-text-tertiary">PNG ou JPG, até 2 MB</p>
        )}
      </div>
      {removed && photoUrl && <input type="hidden" name="removePhoto" value="1" />}
    </div>
  );
}

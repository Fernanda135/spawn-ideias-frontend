"use client";

import { Link2 } from "lucide-react";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useFocusFirstError } from "@/components/auth/use-focus-first-error";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import type { SelectOption } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { UploadField } from "@/components/ui/upload-field";
import type { Game } from "@/lib/types";

/** Jogo escolhido na publicação; isNew marca o jogo externo criado agora. */
export type PickedGame = Game & {
  isNew?: boolean;
  link?: string;
  coverFile?: File;
};

type ExternalGameModalProps = {
  initialName: string;
  genres: SelectOption[];
  onAdd: (game: PickedGame) => void;
  onClose: () => void;
};

export function ExternalGameModal({
  initialName,
  genres,
  onAdd,
  onClose,
}: ExternalGameModalProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState(initialName);
  const [genre, setGenre] = useState("");
  const [link, setLink] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ name?: string; genre?: string }>({});

  useFocusFirstError(formRef, errors);

  // Form próprio, fora do form da publicação, para o Enter não publicar.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = {
      name: name.trim() ? undefined : "Informe o nome do jogo",
      genre: genre ? undefined : "Escolha o gênero",
    };
    if (nextErrors.name || nextErrors.genre) {
      setErrors(nextErrors);
      return;
    }
    onAdd({
      id: `externo-${crypto.randomUUID()}`,
      name: name.trim(),
      genre,
      coverUrl: cover ? URL.createObjectURL(cover) : undefined,
      isNew: true,
      link: link.trim() || undefined,
      coverFile: cover ?? undefined,
    });
  }

  return (
    <Modal open onClose={onClose} title="Adicionar jogo externo">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4"
      >
        <p className="type-meta -mt-2">
          Para jogos que ainda não foram cadastrados pelo desenvolvedor.
        </p>
        <TextField
          label="Nome do jogo"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
          autoComplete="off"
        />
        <SelectField
          label="Gênero"
          placeholder="Escolha o gênero"
          options={genres}
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          error={errors.genre}
        />
        <Field label="Link" optional>
          {({ className, ...control }) => (
            <div className="relative">
              <Link2
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-text-secondary"
              />
              <input
                {...control}
                type="text"
                inputMode="url"
                value={link}
                onChange={(event) => setLink(event.target.value)}
                placeholder="Loja ou site do jogo"
                className={`${className} pl-10.5`}
              />
            </div>
          )}
        </Field>
        <UploadField
          name="cover"
          label="Imagem de capa"
          optional
          onChange={setCover}
        />
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">Adicionar jogo</Button>
        </div>
      </form>
    </Modal>
  );
}

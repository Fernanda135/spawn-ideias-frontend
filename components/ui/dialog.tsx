"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  className: string;
  children: ReactNode;
};

// O <dialog> nativo já prende o foco, fecha no Esc e devolve o foco ao sair.
function Dialog({
  open,
  onClose,
  labelledBy,
  label,
  className,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // O conteúdo cobre o <dialog> inteiro: clique nele mesmo é clique no fundo.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`bg-surface-default text-text-primary backdrop:bg-overlay-scrim ${className}`}
    >
      {open && children}
    </dialog>
  );
}

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  /** Botões do rodapé, com a ação principal por último. */
  actions?: ReactNode;
};

export function Modal({ open, onClose, title, children, actions }: ModalProps) {
  const titleId = useId();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-115 rounded-2xl"
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="type-medium">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="-m-2 cursor-pointer rounded-lg p-2 text-text-secondary hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="text-text-secondary">{children}</div>
        {actions && <div className="flex justify-end gap-2">{actions}</div>}
      </div>
    </Dialog>
  );
}

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
};

export function BottomSheet({
  open,
  onClose,
  label,
  children,
}: BottomSheetProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={label}
      className="mx-auto mt-auto mb-0 w-full max-w-lg rounded-t-2xl"
    >
      <div className="px-5 pt-3 pb-6">
        <span
          aria-hidden
          className="mx-auto mb-5 block h-1 w-10 rounded-full bg-border-strong"
        />
        {children}
      </div>
    </Dialog>
  );
}

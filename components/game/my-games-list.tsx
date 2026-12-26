"use client";

import { Gamepad2, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button, buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { Modal } from "@/components/ui/dialog";
import { formatNumber } from "@/lib/format";
import type { GameWithPosts } from "@/lib/mock-data";
import { editGameHref, myGameHref, ROUTES } from "@/lib/routes";
import { ManagedGameCard } from "./managed-game-card";

export function MyGamesList({
  studioName,
  initialGames,
}: {
  studioName: string;
  initialGames: GameWithPosts[];
}) {
  const router = useRouter();
  const [games, setGames] = useState(initialGames);
  const [toDelete, setToDelete] = useState<GameWithPosts | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusHeadingAfterClose = useRef(false);

  // O botão Excluir some junto com o card: o foco vai para o título.
  useEffect(() => {
    if (toDelete || !focusHeadingAfterClose.current) return;
    focusHeadingAfterClose.current = false;
    headingRef.current?.focus();
  }, [toDelete]);

  // Sem API ainda: o jogo só sai da lista desta tela.
  function confirmDelete() {
    if (!toDelete) return;
    setGames(games.filter((game) => game.id !== toDelete.id));
    toast.success("Jogo excluído");
    focusHeadingAfterClose.current = true;
    setToDelete(null);
  }

  return (
    <>
      <div className="flex items-start gap-4 max-lg:sr-only">
        <div className="mr-auto flex flex-col gap-1">
          <h1 ref={headingRef} tabIndex={-1} className="type-large outline-none">
            Meus jogos
          </h1>
          <p className="type-meta text-text-secondary">
            Jogos da {studioName} e as publicações que receberam
          </p>
        </div>
        <Link href={ROUTES.newGame} className={buttonClasses({ variant: "accent" })}>
          <Plus aria-hidden />
          Cadastrar jogo
        </Link>
      </div>

      {games.length > 0 ? (
        <ul className="grid gap-3 lg:grid-cols-2 lg:gap-4">
          {games.map((game) => (
            <li key={game.id}>
              <ManagedGameCard
                game={game}
                description={game.description ?? ""}
                suggestions={game.updates}
                complaints={game.posts - game.updates}
                unanswered={game.awaitingReply ?? 0}
                href={myGameHref(game.id)}
                onEdit={() => router.push(editGameHref(game.id))}
                onDelete={() => setToDelete(game)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={Gamepad2}
          title="Nenhum jogo cadastrado"
          description="Cadastre um jogo para receber sugestões e reclamações dos jogadores."
          action={
            <Link href={ROUTES.newGame} className={buttonClasses({ variant: "accent" })}>
              <Plus aria-hidden />
              Cadastrar jogo
            </Link>
          }
        />
      )}

      <Modal
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        title={toDelete ? `Excluir ${toDelete.name}?` : "Excluir jogo?"}
        actions={
          <>
            <Button variant="ghost" onClick={() => setToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Excluir jogo
            </Button>
          </>
        }
      >
        {toDelete &&
          `O jogo sai da lista e ${toDelete.posts === 1 ? "a 1 publicação vinculada a ele fica" : `as ${formatNumber(toDelete.posts)} publicações vinculadas a ele ficam`} sem jogo. Isso não pode ser desfeito.`}
      </Modal>
    </>
  );
}

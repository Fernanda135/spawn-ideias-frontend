"use client";

import { FilePen, Moon, Plus } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { DeveloperCard } from "@/components/game/developer-card";
import { GameCard } from "@/components/game/game-card";
import { ManagedGameCard } from "@/components/game/managed-game-card";
import { CategoryPicker } from "@/components/post/category-picker";
import { Comment } from "@/components/post/comment";
import { PostCard } from "@/components/post/post-card";
import type { Post } from "@/components/post/post-card";
import { Alert } from "@/components/ui/alert";
import { Avatar } from "@/components/ui/avatar";
import { BanterLoader } from "@/components/ui/banter-loader";
import { Button } from "@/components/ui/button";
import { EmptyState, LinkRow, StatCard } from "@/components/ui/cards";
import { BottomSheet, Modal } from "@/components/ui/dialog";
import { FilterSelect } from "@/components/ui/filter-select";
import { IconButton } from "@/components/ui/icon-button";
import { LikeButton } from "@/components/ui/like-button";
import { Logo } from "@/components/ui/logo";
import { PasswordField } from "@/components/ui/password-field";
import { SelectField } from "@/components/ui/select-field";
import { Tabs } from "@/components/ui/tabs";
import { CategoryTag, Tag } from "@/components/ui/tag";
import { TextAreaField, TextField } from "@/components/ui/text-field";
import { UploadField } from "@/components/ui/upload-field";
import { picsum } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";
import type { Game, Person } from "@/lib/types";

const GAME: Game = {
  id: "torre-sem-fim",
  name: "Torre Sem Fim",
  genre: "Roguelike",
  developer: "Lumen Studio",
  coverUrl: picsum("torre-sem-fim", 480, 640),
};
const MARINA: Person = { name: "Marina Alves", initials: "MA", tone: "lavender" };
const LUMEN: Person = { name: "Lumen Studio", initials: "LS", tone: "mint" };
const POST: Post = {
  author: MARINA,
  timeLabel: "há 2 h",
  category: "update",
  title: "Modo cooperativo local com tela dividida para dois jogadores",
  body: "Jogo com meu irmão no mesmo sofá e a gente sente falta de dividir a run. Poderia ter vida compartilhada e loot separado para não virar briga.",
  game: GAME,
  likes: 1204,
  liked: true,
  comments: 148,
};
const POST_WITH_IMAGE: Post = { ...POST, imageUrl: picsum("coop-local", 1200, 600) };
const IDEA: Post = {
  ...POST,
  category: "idea",
  title: "Jogo de administrar um fliperama dos anos 90",
  body: "Você compra máquinas usadas, conserta placas e organiza campeonatos.",
  game: undefined,
  suggestedGenre: "Simulação",
  liked: false,
};
const GENRES = [
  { value: "roguelike", label: "Roguelike" },
  { value: "simulacao", label: "Simulação" },
];
const TABS = [
  { value: "recent", label: "Recentes" },
  { value: "popular", label: "Populares" },
];
const BUTTONS = [
  "primary",
  "accent",
  "outline",
  "soft",
  "ghost",
  "danger",
] as const;
const SIZES = ["xs", "sm", "md", "lg"] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="type-medium">{title}</h2>
      {children}
    </section>
  );
}

export function Showcase() {
  const [tab, setTab] = useState("recent");
  const [genre, setGenre] = useState("");
  const [overlay, setOverlay] = useState<"modal" | "sheet" | null>(null);
  const close = () => setOverlay(null);
  const askDelete = () => setOverlay("modal");
  const row = "flex flex-wrap items-center gap-4";

  return (
    <>
      <Section title="Marca, botões e etiquetas">
        <Logo className="w-43.5" />
        {(["md", "sm"] as const).map((size) => (
          <div key={size} className={row}>
            {BUTTONS.map((variant) => (
              <Button key={variant} variant={variant} size={size}>
                <Plus aria-hidden />
                Button
              </Button>
            ))}
          </div>
        ))}
        <div className={row}>
          <IconButton label="Exemplo">
            <Moon aria-hidden />
          </IconButton>
          <IconButton label="Exemplo preenchido" filled>
            <Moon aria-hidden />
          </IconButton>
          <LikeButton initialCount={1204} />
          <LikeButton initialCount={1204} initialLiked variant="pill" />
        </div>
        <div className={row}>
          <CategoryTag category="idea" />
          <CategoryTag category="update" />
          <CategoryTag category="complaint" />
          <Tag>Roguelike</Tag>
          <Tag tone="developer">Desenvolvedor do jogo</Tag>
          <Tag tone="player">Jogador</Tag>
        </div>
        <div className={row}>
          {(["circle", "square"] as const).map((shape) =>
            SIZES.map((size) => (
              <Avatar
                key={shape + size}
                person={{ name: "Marina Alves", initials: "MA" }}
                size={size}
                shape={shape}
              />
            )),
          )}
        </div>
      </Section>

      <Section title="Campos">
        <div className="grid gap-6 md:grid-cols-3">
          <TextField label="Nome" optional defaultValue="Texto do campo" />
          <PasswordField label="Senha" error="Mensagem de erro" />
          <SelectField label="Gênero" options={GENRES} placeholder="Escolha" />
          <TextAreaField label="Descrição" optional />
          <UploadField name="cover" label="Capa do jogo" />
        </div>
        <CategoryPicker name="category" defaultValue="update" />
        <div className={row}>
          <Tabs label="Ordenar" items={TABS} value={tab} onChange={setTab} />
          <FilterSelect
            label="Gênero"
            options={GENRES}
            value={genre}
            onChange={setGenre}
          />
        </div>
      </Section>

      <Section title="Carregamento">
        <div className="flex gap-6">
          <div className="flex size-40 items-center justify-center rounded-2xl bg-background-canvas">
            <BanterLoader />
          </div>
          <div className="flex size-40 items-center justify-center rounded-2xl bg-navigation-background">
            <BanterLoader />
          </div>
        </div>
      </Section>

      <Section title="Avisos, modal e folha">
        <div className="grid gap-4 md:grid-cols-2">
          <Alert tone="danger">Mensagem</Alert>
          <Alert tone="success">Mensagem</Alert>
        </div>
        <div className={row}>
          <Button variant="danger" onClick={askDelete}>
            Abrir modal
          </Button>
          <Button variant="outline" onClick={() => setOverlay("sheet")}>
            Abrir folha
          </Button>
        </div>
        <Modal
          open={overlay === "modal"}
          onClose={close}
          title="Excluir publicação?"
          actions={
            <>
              <Button variant="ghost" onClick={close}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={close}>
                Excluir
              </Button>
            </>
          }
        >
          Isso não pode ser desfeito.
        </Modal>
        <BottomSheet
          open={overlay === "sheet"}
          onClose={close}
          label="Exemplo de folha"
        >
          Conteúdo da folha
        </BottomSheet>
      </Section>

      <Section title="Publicações e comentários">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_390px]">
          <PostCard
            post={POST_WITH_IMAGE}
            onEdit={() => {}}
            onDelete={askDelete}
          />
          <PostCard
            post={POST_WITH_IMAGE}
            onEdit={() => {}}
            onDelete={askDelete}
          />
          <PostCard post={POST} />
          <PostCard post={IDEA} />
        </div>
        <Comment
          author={{ name: "Rafael Beta", initials: "RB", tone: "coral" }}
          timeLabel="há 1 h"
          body="Apoio muito. Se a câmera dividir só quando necessário, já resolve os andares grandes do bioma de gelo."
          likes={214}
          liked
        />
        <Comment
          author={LUMEN}
          timeLabel="há 1 h"
          body="O cooperativo local está em desenvolvimento."
          likes={312}
          fromDeveloper
        />
      </Section>

      <Section title="Jogos, desenvolvedores e cartões">
        <div className="grid items-start gap-6 md:grid-cols-[240px_1fr_1fr]">
          <GameCard game={GAME} posts={312} href={ROUTES.games} />
          <div className="flex flex-col gap-6">
            <DeveloperCard
              developer={{ name: "Vela Jogos", initials: "VJ" }}
              bio="Bio do desenvolvedor"
              followers={642}
              games={1}
            />
            <StatCard value="3.410" label="curtidas recebidas" />
            <LinkRow
              icon={FilePen}
              title="Minhas publicações"
              description="27 publicações"
              href={ROUTES.myPosts}
            />
          </div>
          <ManagedGameCard
            game={GAME}
            description="Roguelike de escalada em que cada andar é gerado na hora. Morreu, recomeça do térreo com o que aprendeu."
            suggestions={204}
            complaints={108}
            unanswered={12}
            href="#"
            onEdit={() => {}}
            onDelete={askDelete}
          />
        </div>
        <EmptyState
          icon={FilePen}
          title="Você ainda não publicou"
          description="Conte uma ideia de jogo, sugira uma atualização ou relate um problema."
          action={
            <Button variant="accent">
              <Plus aria-hidden />
              Nova publicação
            </Button>
          }
        />
      </Section>
    </>
  );
}

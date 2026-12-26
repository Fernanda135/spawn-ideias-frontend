import type { Metadata } from "next";
import { NewPostForm } from "@/components/post/new-post-form";
import { CategoryTag } from "@/components/ui/tag";
import { PLATFORM_GAMES } from "@/lib/mock-data";
import type { Category } from "@/lib/types";

export const metadata: Metadata = { title: "Nova publicação | Spawn Ideias" };

const CATEGORY_HELP: { category: Category; text: string }[] = [
  {
    category: "update",
    text: "Algo que um jogo cadastrado poderia ganhar ou mudar.",
  },
  { category: "complaint", text: "Um problema ou bug em um jogo cadastrado." },
  {
    category: "idea",
    text: "Uma ideia de jogo que ainda não existe. Você indica o gênero.",
  },
];

export default function NewPostPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-start gap-8 lg:p-6">
      <div className="min-w-0 flex-1 bg-surface-default p-4 sm:p-6 lg:rounded-2xl lg:border lg:border-border-default lg:p-8">
        <NewPostForm games={PLATFORM_GAMES} />
      </div>
      <aside className="w-72 shrink-0 rounded-2xl border border-border-default bg-surface-default p-5 max-xl:hidden">
        <h2 className="mb-3 text-[1.0625rem] leading-6 font-bold">
          Como cada categoria funciona
        </h2>
        <dl className="flex flex-col gap-3">
          {CATEGORY_HELP.map(({ category, text }) => (
            <div key={category} className="flex flex-col items-start gap-1">
              <dt>
                <CategoryTag category={category} />
              </dt>
              <dd className="type-meta text-text-secondary">{text}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

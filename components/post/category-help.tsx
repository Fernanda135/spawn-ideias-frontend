import { CategoryTag } from "@/components/ui/tag";
import type { Category } from "@/lib/types";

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

/** Coluna "Como cada categoria funciona", ao lado do formulário. */
export function CategoryHelp() {
  return (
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
  );
}

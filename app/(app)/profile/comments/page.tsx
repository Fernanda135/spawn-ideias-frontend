import { ChevronRight, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBackLink } from "@/components/layout/back-link";
import { MobilePageBar } from "@/components/layout/top-bar";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/cards";
import { formatCount, formatTimeAgo } from "@/lib/format";
import { CURRENT_USER, MY_COMMENTS } from "@/lib/mock-data";
import { postCommentsHref, ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Meus comentários | Spawn Ideias" };

export default function MyCommentsPage() {
  return (
    <div data-own-mobile-top-bar className="mx-auto w-full max-w-6xl lg:p-6">
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Meus comentários"
          titleAs="p"
          backHref={ROUTES.profile}
        />
      </div>
      <PageBackLink fallbackHref={ROUTES.profile}>Meu perfil</PageBackLink>
      <div className="mb-5 flex flex-col gap-1 max-lg:sr-only">
        <h1 className="type-large">Meus comentários</h1>
        <p className="type-meta text-text-secondary">
          {formatCount(CURRENT_USER.stats.comments, "comentário", "comentários")} em
          publicações da comunidade
        </p>
      </div>

      <div className="max-lg:p-4">
        {MY_COMMENTS.length > 0 ? (
          <ul className="flex flex-col divide-y divide-border-default overflow-hidden rounded-2xl border border-border-default bg-surface-default">
            {MY_COMMENTS.map((comment) => (
              <li key={comment.id}>
                <Link
                  href={postCommentsHref(comment.postId)}
                  className="flex items-center gap-3 px-4 py-3.5 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary lg:px-5"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="type-label">“{comment.body}”</span>
                    <span className="type-caption text-text-tertiary">
                      em {comment.postTitle}
                      {comment.gameName && `, ${comment.gameName}`} ·{" "}
                      {formatTimeAgo(comment.minutesAgo)}
                    </span>
                  </span>
                  <ChevronRight aria-hidden className="size-4 shrink-0 text-text-tertiary" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="Você ainda não comentou"
            description="Seus comentários em publicações da comunidade aparecem aqui."
            action={
              <Link href={ROUTES.home} className={buttonClasses({ variant: "soft" })}>
                Ver publicações
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}

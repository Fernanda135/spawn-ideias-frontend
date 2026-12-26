import type { Metadata } from "next";
import { OwnMobileBars } from "@/components/layout/own-mobile-bars";
import { MobilePageBar } from "@/components/layout/top-bar";
import { MyPostsList } from "@/components/post/my-posts-list";
import { MY_POSTS } from "@/lib/mock-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Minhas publicações | Spawn Ideias",
};

export default function MyPostsPage() {
  return (
    // No celular, a barra do topo vira "← Minhas publicações", de volta ao Perfil.
    <div className="mx-auto flex w-full max-w-6xl flex-col lg:gap-5 lg:p-6">
      <OwnMobileBars top />
      <div className="sticky top-0 z-20 lg:hidden">
        <MobilePageBar
          title="Minhas publicações"
          titleAs="p"
          backHref={ROUTES.profile}
        />
      </div>
      <MyPostsList initialPosts={MY_POSTS} />
    </div>
  );
}

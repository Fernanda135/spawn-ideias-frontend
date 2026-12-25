import type { Metadata } from "next";

export const metadata: Metadata = { title: "Minhas publicações | Spawn Ideias" };

export default function MyPostsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Minhas publicações</h1>
    </div>
  );
}

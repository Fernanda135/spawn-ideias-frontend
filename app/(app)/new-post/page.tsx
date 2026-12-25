import type { Metadata } from "next";

export const metadata: Metadata = { title: "Nova publicação | Spawn Ideias" };

export default function NewPostPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Nova publicação</h1>
    </div>
  );
}

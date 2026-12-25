import type { Metadata } from "next";

export const metadata: Metadata = { title: "Meu perfil | Spawn Ideias" };

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 lg:p-6">
      <h1 className="type-large">Meu perfil</h1>
    </div>
  );
}

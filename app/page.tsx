import { logout } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <h1 className="type-display text-center">SPAWN IDEIAS</h1>
      <form action={logout}>
        <Button type="submit">Sair</Button>
      </form>
    </main>
  );
}

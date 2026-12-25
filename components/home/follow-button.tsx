"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function FollowButton({ name }: { name: string }) {
  const [following, setFollowing] = useState(false);
  return (
    <Button
      size="sm"
      variant={following ? "outline" : "soft"}
      aria-pressed={following}
      onClick={() => setFollowing(!following)}
      className="shrink-0"
    >
      {following ? "Seguindo" : "Seguir"}
      <span className="sr-only"> {name}</span>
    </Button>
  );
}

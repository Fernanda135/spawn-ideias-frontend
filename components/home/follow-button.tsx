"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type FollowButtonProps = {
  name: string;
  /** Se o usuário já segue (sem API, muda só na tela). */
  initialFollowing?: boolean;
  className?: string;
};

export function FollowButton({
  name,
  initialFollowing = false,
  className = "",
}: FollowButtonProps) {
  const [following, setFollowing] = useState(initialFollowing);
  return (
    <Button
      size="sm"
      variant={following ? "outline" : "soft"}
      aria-pressed={following}
      onClick={() => setFollowing(!following)}
      className={`shrink-0 gap-1.5! ${className}`}
    >
      {following && <Check aria-hidden />}
      {following ? "Seguindo" : "Seguir"}
      <span className="sr-only"> {name}</span>
    </Button>
  );
}

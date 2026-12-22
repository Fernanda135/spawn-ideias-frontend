"use client";

import { Moon } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import { THEME_STORAGE_KEY } from "@/lib/theme";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Sem armazenamento (navegação privada), o tema vale só nesta visita.
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <IconButton
      label="Alternar tema claro e escuro"
      onClick={toggleTheme}
      className={className}
    >
      <Moon aria-hidden />
    </IconButton>
  );
}

import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spawn Ideias",
  description: "Spawn Ideias é uma plataforma de compartilhamento de ideias e projetos inovadores, conectando criadores e entusiastas para inspirar e impulsionar a criatividade.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      // O script do tema altera data-theme antes da hidratação.
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

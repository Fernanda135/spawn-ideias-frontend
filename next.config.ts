import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Imagens de exemplo do Lorem Picsum enquanto não há imagens reais.
    remotePatterns: [new URL("https://picsum.photos/seed/**")],
  },
  experimental: {
    // A capa do jogo pode ter até 5 MB (a foto do cadastro, 2 MB); o limite
    // padrão é 1 MB.
    serverActions: { bodySizeLimit: "6mb" },
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

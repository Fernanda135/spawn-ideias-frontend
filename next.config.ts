import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Imagens de exemplo do Lorem Picsum enquanto não há imagens reais.
    remotePatterns: [new URL("https://picsum.photos/seed/**")],
  },
  experimental: {
    // A foto do cadastro pode ter até 2 MB; o limite padrão é 1 MB.
    serverActions: { bodySizeLimit: "3mb" },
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

import { VitePWA } from "vite-plugin-pwa";
export default {
  base: "./",
  plugins: [
    VitePWA({
      manifestFilename: "manifest.json",
      registerType: "autoUpdate",
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"] },
      manifest: {
        name: "AUAUDESTROU",
        short_name: "AUAUDESTROU",
        description: "Demonstração de adestramento canino em Porto Alegre, RS",
        lang: "pt-BR",
        theme_color: "#006954",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "./",
        icons: [192, 512].map((n) => ({
          src: "./cao-v2-" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
          purpose: "any maskable",
        })),
      },
    }),
  ],
};

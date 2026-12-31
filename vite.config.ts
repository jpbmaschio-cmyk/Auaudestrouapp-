import { version } from "./package.json";
import { VitePWA } from "vite-plugin-pwa";
export default {
  base: "./",
  define: { "import.meta.env.VITE_APP_VERSION": JSON.stringify(version) },
  build: {
    rollupOptions: { input: ["index.html", "conheca.html", "marketing.html"] },
  },
  plugins: [
    VitePWA({
      manifestFilename: "manifest.json",
      registerType: "prompt",
      injectRegister: false,
      strategies: "injectManifest",
      srcDir: "pwa",
      filename: "sw.js",
      injectManifest: {
        rollupFormat: "iife",
        globIgnores: [
          "divulgacao/**",
          "kit/**",
          "campanha/**",
          "marketing.html",
          "conheca.html",
          "entrar.*",
        ],
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
      },
      manifest: {
        name: "AUAUDESTROU",
        short_name: "AUAUDESTROU",
        description: "Academia de adestramento positivo em Porto Alegre, RS",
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

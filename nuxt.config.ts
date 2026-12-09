// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false, // for dev mode only
  css: ["~/assets/css/reset.css", "~/assets/css/main.css"],
  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/hints",
    "@nuxt/image",
    "@nuxt/test-utils/module",
    "@nuxt/ui",
    "@pinia/nuxt",
    "@nuxt/fonts",
    "@nuxt/icon",
  ],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  fonts: {
    families: [
      { name: "Encode Sans Expanded", provider: "google", global: true },
    ],
  },
  icon: {
    customCollections: [
      {
        prefix: "icon                     ",
        dir: "./assets/icons",
        // if you want to include all the icons in nested directories:
        // recursive: true,
      },
    ],
  },
  app: {
    head: {
      title: "Gerenciador de Projetos",
      htmlAttrs: {
        lang: "pt-BR",
      },
    },
  },
  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  ui: {
    colorMode: false,
  },
});

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // ssr: false, // for dev mode only
  css: ["~/assets/css/reset.css", "~/assets/css/main.css"],
  modules: [
    // "@nuxt/a11y",
    "@nuxt/eslint",
    // "@nuxt/hints",
    "@nuxt/image",
    // "@nuxt/test-utils/module",
    "@nuxt/ui",
    "@pinia/nuxt",
    '@vueuse/nuxt',
    "nuxt-mongoose",
  ],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  fonts: {
    families: [
      { name: "Encode Sans Expanded", provider: "google", global: true },
    ],
  },
   icon: {
    clientBundle: {
      scan: true
    }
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
   mongoose: {
    uri: process.env.NUXT_MONGOOSE_URI,
    options: {},
    modelsDir: 'models',
  },
    runtimeConfig: {
      apiKey: "",
      authDomain: "",
      databaseURL: "",
      projectId: "",
      storageBucket: "",
      messagingSenderId:"",
      appId: "",
      measurementId: ""
  },
});

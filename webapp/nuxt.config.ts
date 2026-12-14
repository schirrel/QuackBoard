// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // ssr: false, // for dev mode only
  css: ['~/assets/css/reset.css', '~/assets/css/main.css'],
  modules: [
    '@nuxt/a11y',
    '@nuxt/fonts',
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/test-utils/module',
    '@nuxt/ui',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    'nuxt-mongoose'
    // "@netlify/nuxt",
  ],
  eslint: {
    config: {
      formatters: {
        css: true,
        html: true,
        markdown: 'prettier' // or 'dprint'
      }
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  fonts: {
    families: [{ name: 'Encode Sans Expanded', provider: 'google', global: true }]
  },
  icon: {
    clientBundle: {
      scan: true
    }
  },
  app: {
    head: {
      title: 'Gerenciador de Projetos',
      htmlAttrs: {
        lang: 'pt-BR'
      },
      meta: [
        {
          name: 'description',
          content: 'O gerenciador de projetos que vai levar sua produtividade aos céus'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          type: 'image/x-icon',
          href: '/apple-touch-icon.png'
        },
        { rel: 'icon', type: 'image/x-icon', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/x-icon', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ]
    }
  },
  vite: {
    server: {
      watch: {
        usePolling: true
      }
    }
  },
  ui: {
    colorMode: false
  },
  mongoose: {
    uri: process.env.NUXT_MONGOOSE_URI,
    options: {},
    modelsDir: 'models'
  },
  runtimeConfig: {
    apiKey: '',
    authDomain: '',
    databaseURL: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
    measurementId: ''
  }
})

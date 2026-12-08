export default defineNuxtConfig({
  compatibilityDate: "2026-08-11",
  devtools: { enabled: false },
  experimental: {
    appManifest: false,
  },
  storybook: {
    port: 6007,
  },
  modules: ["@pinia/nuxt", "@nuxt/content", "@nuxtjs/storybook"],
  css: ["~/assets/css/main.scss"],
  nitro: {
    prerender: {
      ignore: ["/__nuxt_content/content/sql_dump.txt"],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
  },
});

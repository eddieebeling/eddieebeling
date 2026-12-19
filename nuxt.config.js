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
  content: {
    // Headings keep their ids, so #links still work, but aren't wrapped in
    // links to themselves.
    renderer: { anchorLinks: false },
  },
  nitro: {
    prerender: {
      // Nuxt Content's per-collection SQL dumps are only for querying content
      // in the browser. Every page loads its content at build time through
      // server/api/, so no dump is published. A prefix covers every collection.
      ignore: ["/__nuxt_content/"],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
      script: [
        {
          // Apply the saved theme before the first paint, so a light-theme
          // visitor never sees the dark default flash. Keep the "ee-theme"
          // key in step with stores/theme.js.
          innerHTML: 'try{if(localStorage.getItem("ee-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}',
        },
      ],
    },
  },
});

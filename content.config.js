import { defineCollection, defineContentConfig } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "portfolio.md",
    }),
    heirtag: defineCollection({
      type: "page",
      source: "heirtag/*.md",
    }),
  },
});

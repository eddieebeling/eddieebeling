import { defineStore } from "pinia";

export const useSiteContentStore = defineStore("siteContent", {
  state: () => ({
    data: {},
  }),
  getters: {
    // Social links keyed by lowercased label, for example socialLinks.github.href.
    socialLinks: (state) => Object.fromEntries((state.data.contact?.socialLinks ?? []).map((link) => [link.label.toLowerCase(), link])),
  },
  actions: {
    setContent(content) {
      const { meta = {}, navigation, ...document } = content;

      this.data = {
        ...document,
        ...meta,
        navigation,
      };
    },
  },
});

import { defineStore } from "pinia";

const storageKey = "ee-theme";
const themes = ["dark", "light"];

export const useThemeStore = defineStore("theme", {
  state: () => ({
    current: "dark",
  }),
  getters: {
    isLight: (state) => state.current === "light",
  },
  actions: {
    setTheme(nextTheme) {
      if (!themes.includes(nextTheme)) return;

      this.current = nextTheme;

      if (!import.meta.client) return;

      if (nextTheme === "light") {
        document.documentElement.dataset.theme = "light";
      } else {
        document.documentElement.removeAttribute("data-theme");
      }

      localStorage.setItem(storageKey, nextTheme);
    },
    toggleTheme() {
      this.setTheme(this.isLight ? "dark" : "light");
    },
    restoreTheme() {
      if (!import.meta.client) return;

      const savedTheme = localStorage.getItem(storageKey);

      if (themes.includes(savedTheme)) {
        this.setTheme(savedTheme);
      }
    },
  },
});

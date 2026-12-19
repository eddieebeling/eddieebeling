import { expect, userEvent, within } from "storybook/test";
import SiteHeader from "./SiteHeader.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Site Header",
  component: SiteHeader,
  parameters: {
    docs: {
      description: {
        component: [
          "The site banner: the wordmark, the primary navigation (`NavLink`) and the `ThemeToggle`. On the home page the links go to `#section`; on other pages, to `/#section`. Its layout styles live in `assets/css/main.scss`.",
          "",
          "**Use it** at the top of every page.",
          "",
          "**Accessibility:** a `<header>` (the banner landmark) around a `<nav>` named by `navigation.ariaLabel`. The wordmark link's name matches its visible text; the \"EE\" mark is `aria-hidden`.",
        ].join("\n"),
      },
    },
    layout: "fullscreen",
  },
};

const render = () => ({
  components: { SiteHeader },
  setup() {
    usePortfolioContent();
  },
  template: "<SiteHeader />",
});

export const Default = { render };

export const ThemeToggle = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const labels = portfolio.navigation.theme;
    const group = canvas.getByRole("group", { name: labels.label });
    const dark = within(group).getByRole("button", { name: labels.dark });
    const light = within(group).getByRole("button", { name: labels.light });

    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(light).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");

    await userEvent.click(light);
    await expect(light).toHaveAttribute("aria-pressed", "true");
    await expect(dark).toHaveAttribute("aria-pressed", "false");
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(localStorage.getItem("ee-theme")).toBe("light");

    // Switch back so the saved theme doesn't leak into other stories.
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(light).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");
    await expect(localStorage.getItem("ee-theme")).toBe("dark");
  },
};

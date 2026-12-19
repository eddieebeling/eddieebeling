import { expect, userEvent, within } from "storybook/test";
import SiteHeader from "./SiteHeader.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Site Header",
  component: SiteHeader,
  parameters: {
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

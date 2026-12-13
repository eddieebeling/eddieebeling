import { expect, userEvent, within } from "storybook/test";
import ThemeToggle from "./ThemeToggle.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

const labels = portfolio.navigation.theme;

export default {
  title: "Design System/Theme Toggle",
  component: ThemeToggle,
  parameters: {
    layout: "centered",
  },
  render: () => ({
    components: { ThemeToggle },
    setup() {
      usePortfolioContent();
    },
    template: "<ThemeToggle />",
  }),
};

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const group = canvas.getByRole("group", { name: labels.label });
    const dark = within(group).getByRole("button", { name: labels.dark });
    const light = within(group).getByRole("button", { name: labels.light });

    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(light).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");

    await userEvent.click(light);
    await expect(light).toHaveAttribute("aria-pressed", "true");
    await expect(dark).toHaveAttribute("aria-pressed", "false");
    await expect(light).toHaveAccessibleName(labels.light);
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(localStorage.getItem("ee-theme")).toBe("light");

    // Switch back so the saved theme doesn't leak into other stories.
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(light).toHaveAttribute("aria-pressed", "false");
    await expect(dark).toHaveAccessibleName(labels.dark);
    await expect(root).not.toHaveAttribute("data-theme");
    await expect(localStorage.getItem("ee-theme")).toBe("dark");
  },
};

export const Keyboard = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const dark = canvas.getByRole("button", { name: labels.dark });
    const light = canvas.getByRole("button", { name: labels.light });

    await userEvent.tab();
    await expect(dark).toHaveFocus();
    await userEvent.tab();
    await expect(light).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(light).toHaveAttribute("aria-pressed", "true");
    await expect(dark).toHaveAttribute("aria-pressed", "false");
    await expect(root).toHaveAttribute("data-theme", "light");

    // Space on Dark switches back, so the saved theme doesn't leak into other stories.
    await userEvent.tab({ shift: true });
    await expect(dark).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(light).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");
    await expect(localStorage.getItem("ee-theme")).toBe("dark");
  },
};

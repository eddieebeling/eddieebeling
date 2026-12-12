import { expect, userEvent, within } from "storybook/test";
import ThemeToggle from "./ThemeToggle.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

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
    const toggle = canvas.getByRole("button", { name: "Switch to light mode" });

    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toHaveAccessibleName("Switch to dark mode");
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(localStorage.getItem("ee-theme")).toBe("light");

    // Switch back so the saved theme doesn't leak into other stories.
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(root).not.toHaveAttribute("data-theme");
    await expect(localStorage.getItem("ee-theme")).toBe("dark");
  },
};

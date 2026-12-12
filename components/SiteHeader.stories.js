import { expect, userEvent, within } from "storybook/test";
import SiteHeader from "./SiteHeader.vue";
import { useSiteContentStore } from "~/stores/siteContent";

const storyContent = {
  brand: {
    name: "EDDIE EBELING",
    mark: "EE",
  },
  navigation: {
    ariaLabel: "Primary navigation",
    links: [
      { id: "about", label: "About" },
      { id: "technologies", label: "Technologies" },
      { id: "experience", label: "Experience" },
      { id: "contact", label: "Contact" },
    ],
    theme: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      light: "Light",
      dark: "Dark",
    },
  },
  ui: {
    lightThemeIcon: "☼",
    darkThemeIcon: "☾",
  },
};

export default {
  title: "Site Header",
  component: SiteHeader,
  parameters: {
    layout: "fullscreen",
  },
};

const render = () => ({
  components: { SiteHeader },
  setup() {
    const siteContent = useSiteContentStore();
    siteContent.setContent(storyContent);
  },
  template: "<SiteHeader />",
});

export const Default = { render };

export const ThemeToggle = {
  render,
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

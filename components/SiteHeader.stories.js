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
      label: "Theme",
      dark: "Dark",
      light: "Light",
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
    const labels = storyContent.navigation.theme;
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

import SiteHeader from "./SiteHeader.vue";
import { useSiteContentStore } from "~/stores/siteContent";

const storyContent = {
  brand: {
    name: "EDDIE EBELING",
    mark: "EE",
    homeLabel: "Eddie Ebeling home",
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

export const Default = {
  render: () => ({
    components: { SiteHeader },
    setup() {
      const siteContent = useSiteContentStore();
      siteContent.setContent(storyContent);
    },
    template: "<SiteHeader />",
  }),
};

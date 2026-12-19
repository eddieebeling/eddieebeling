import HeroSection from "./HeroSection.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Hero Section",
  component: HeroSection,
  parameters: {
    docs: {
      description: {
        component: [
          "The home page's opening section: eyebrow, heading, intro, the two actions (a `Button` to Experience and an external `TextLink` to GitHub), the current-role note and the portrait. Its copy comes from `hero` in the content.",
          "",
          "**Use it** once, at the top of the home page.",
          "",
          "**Accessibility:** it holds the page's only `<h1>`. The portrait's alt text is `hero.visual.imageAlt`; the orbits, stamp and caption are decorative. On the page it sits inside `<main>`, which clips the orbits at the edge of the window.",
        ].join("\n"),
      },
    },
    layout: "fullscreen",
  },
  render: () => ({
    components: { HeroSection },
    setup() {
      usePortfolioContent();
    },
    // Inside <main>, as on the page, which clips the orbits at the edge of the window.
    template: "<main><HeroSection /></main>",
  }),
};

export const Default = {};

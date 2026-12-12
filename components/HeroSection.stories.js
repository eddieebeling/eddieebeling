import HeroSection from "./HeroSection.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Hero Section",
  component: HeroSection,
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { HeroSection },
    setup() {
      usePortfolioContent();
    },
    template: "<HeroSection />",
  }),
};

export const Default = {};

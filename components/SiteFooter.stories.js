import SiteFooter from "./SiteFooter.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Site Footer",
  component: SiteFooter,
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { SiteFooter },
    setup() {
      usePortfolioContent();
    },
    template: "<SiteFooter />",
  }),
};

export const Default = {};

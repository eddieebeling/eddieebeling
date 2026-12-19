import SiteFooter from "./SiteFooter.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Site Footer",
  component: SiteFooter,
  parameters: {
    docs: {
      description: {
        component: [
          "The site footer: the copyright years, a back-to-top link and the email link, both `TextLink`s with `variant=\"plain\"`. Its copy comes from `footer` in the content.",
          "",
          "**Use it** at the bottom of every page, outside `<main>`, so it is the page's contentinfo landmark.",
        ].join("\n"),
      },
    },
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

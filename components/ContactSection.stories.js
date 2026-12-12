import ContactSection from "./ContactSection.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Contact Section",
  component: ContactSection,
  parameters: {
    layout: "fullscreen",
  },
  render: () => ({
    components: { ContactSection },
    setup() {
      usePortfolioContent();
    },
    // Submitting would post to Netlify Forms, which only exists on the
    // deployed site, so the story stops it here.
    template: `<div @submit.prevent><ContactSection /></div>`,
  }),
};

export const Default = {};

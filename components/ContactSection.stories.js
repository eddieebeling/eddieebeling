import ContactSection from "./ContactSection.vue";
import { usePortfolioContent } from "../.storybook/portfolio";

export default {
  title: "Patterns/Contact Section",
  component: ContactSection,
  parameters: {
    docs: {
      description: {
        component: [
          "The contact section: heading and copy, the Netlify form, and the social links. The form posts to `/thank-you` through Netlify Forms.",
          "",
          "**Use it** once, as the last section of the home page.",
          "",
          "**Keep in mind:** Netlify Forms matches the form by `name=\"contact\"`, `data-netlify` and its field names, so changing those needs a matching change in Netlify. The story stops submission, because Netlify Forms only exists on the deployed site.",
          "",
          "**Accessibility:** every field is a `FormField`, with a hidden honeypot field for spam. The social links are external `TextLink`s (`variant=\"accent\"`) that announce they open a new tab.",
        ].join("\n"),
      },
    },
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

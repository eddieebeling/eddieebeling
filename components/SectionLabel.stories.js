import SectionLabel from "./SectionLabel.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Design System/Section Label",
  component: SectionLabel,
  parameters: {
    docs: {
      description: {
        component: [
          "The small uppercase label that names a page section, such as About or Technologies. `as` sets the element: `div` (default), `p` or `span`.",
          "",
          "**Use it** at the top of each page section, before the section's heading.",
          "",
          "**Use something else for** a lead-in directly above a heading (`Eyebrow`).",
          "",
          "**Accessibility:** it is styled text, not a heading. Each section still needs its own `<h2>`.",
        ].join("\n"),
      },
    },
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    as: { control: "select", options: ["div", "p", "span"] },
  },
  args: {
    label: portfolio.sections.about.label,
    as: "div",
  },
  render: (args) => ({
    components: { SectionLabel },
    setup: () => ({ args }),
    template: `<SectionLabel :as="args.as">{{ args.label }}</SectionLabel>`,
  }),
};

export const Default = {};

import SectionLabel from "./SectionLabel.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Design System/Section Label",
  component: SectionLabel,
  parameters: {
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

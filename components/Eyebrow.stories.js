import Eyebrow from "./Eyebrow.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Design System/Eyebrow",
  component: Eyebrow,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    dot: { control: "boolean" },
  },
  args: {
    label: portfolio.hero.eyebrow,
    dot: true,
  },
  render: (args) => ({
    components: { Eyebrow },
    setup: () => ({ args }),
    template: `<Eyebrow :dot="args.dot">{{ args.label }}</Eyebrow>`,
  }),
};

export const WithDot = {};

export const WithoutDot = {
  args: { dot: false },
};

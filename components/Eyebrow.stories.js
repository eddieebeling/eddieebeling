import Eyebrow from "./Eyebrow.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Design System/Eyebrow",
  component: Eyebrow,
  parameters: {
    docs: {
      description: {
        component: [
          "A short uppercase lead-in above a heading, such as the hero's role and location. `dot` adds a small accent dot.",
          "",
          "**Use it** once, directly above a section's main heading.",
          "",
          "**Use something else for** naming a page section (`SectionLabel`). Don't put links or actions in it.",
          "",
          "**Accessibility:** renders a `<p>`; the dot is `aria-hidden`.",
        ].join("\n"),
      },
    },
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

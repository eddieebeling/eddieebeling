import TechnologyGrid from "./TechnologyGrid.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Patterns/Technology Grid",
  component: TechnologyGrid,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    items: { control: "object" },
    ariaLabel: { control: "text" },
  },
  args: {
    items: portfolio.technologies.items,
    ariaLabel: portfolio.technologies.ariaLabel,
  },
  render: (args) => ({
    components: { TechnologyGrid },
    setup: () => ({ args }),
    template: `<TechnologyGrid v-bind="args" />`,
  }),
};

export const Default = {};

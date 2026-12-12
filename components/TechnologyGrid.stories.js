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
    label: { control: "text" },
  },
  args: {
    items: portfolio.technologies.items,
    label: portfolio.technologies.ariaLabel,
  },
  render: (args) => ({
    components: { TechnologyGrid },
    setup: () => ({ args }),
    template: `<TechnologyGrid v-bind="args" />`,
  }),
};

export const Default = {};

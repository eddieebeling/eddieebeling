import TechnologyGrid from "./TechnologyGrid.vue";
import { portfolio } from "../.storybook/portfolio";

export default {
  title: "Patterns/Technology Grid",
  component: TechnologyGrid,
  parameters: {
    docs: {
      description: {
        component: [
          "A numbered grid of technologies: four columns on desktop, two on phones. `items` is a list of strings and `ariaLabel` names the list.",
          "",
          "**Use it for** a short set of items of equal weight.",
          "",
          "**Use something else for** items with a description, a date or a link (`ListRow`, which `ExperienceItem` is built on) and a list that should move (`Capabilities`).",
          "",
          "**Accessibility:** a `<ul>` named by `ariaLabel`. The numbers show order only.",
        ].join("\n"),
      },
    },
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

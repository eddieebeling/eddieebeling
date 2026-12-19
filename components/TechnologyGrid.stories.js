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
          "**Use something else for** dated rows with a detail line (`ExperienceItem`) and a list that should move (`Capabilities`). There is no row component yet for items with a description or a link (#39): if you need one, generalise `ExperienceItem` rather than copying its styles.",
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

import ExperienceItem from "./ExperienceItem.vue";
import { portfolio } from "../.storybook/portfolio";

const [currentRole, ...earlierRoles] = portfolio.experience.roles;

export default {
  title: "Patterns/Experience Item",
  component: ExperienceItem,
  parameters: {
    docs: {
      description: {
        component: [
          "One role in the Experience list: years, role, company and an optional detail line. It is a `ListRow` with role-shaped props (`years`, `role`, `company`, `detail`) and the hover indent on.",
          "",
          "**Use it** inside the career list, one per role, in the order of `experience.roles` in the content.",
          "",
          "**Use something else for** rows that aren't roles: use `ListRow`, or wrap it in a new row component the way this one does.",
          "",
          "**Accessibility:** an `<article>` with the role as an `<h3>`, so it belongs under the section's `<h2>`.",
        ].join("\n"),
      },
    },
    layout: "padded",
  },
  argTypes: {
    years: { control: "text" },
    role: { control: "text" },
    company: { control: "text" },
    detail: { control: "text" },
  },
  render: (args) => ({
    components: { ExperienceItem },
    setup: () => ({ args }),
    template: `<div style="max-width: 72rem;"><ExperienceItem v-bind="args" /></div>`,
  }),
};

export const CurrentRole = {
  args: { ...currentRole },
};

// The earliest role, whose long title wraps to two lines on narrow screens.
export const EarlierRole = {
  args: { ...earlierRoles.at(-1) },
};

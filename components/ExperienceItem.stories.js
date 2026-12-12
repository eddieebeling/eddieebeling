import ExperienceItem from "./ExperienceItem.vue";
import { portfolio } from "../.storybook/portfolio";

const [currentRole, ...earlierRoles] = portfolio.experience.roles;

export default {
  title: "Patterns/Experience Item",
  component: ExperienceItem,
  parameters: {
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

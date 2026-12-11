import NavLink from "./NavLink.vue";

export default {
  title: "Design System/Nav Links",
  component: NavLink,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    href: { control: "text" },
  },
  args: {
    label: "Experience",
    href: "#experience",
  },
  render: (args) => ({
    components: { NavLink },
    setup: () => ({ args }),
    template: `<NavLink v-bind="args">{{ args.label }}</NavLink>`,
  }),
};

export const Default = {};

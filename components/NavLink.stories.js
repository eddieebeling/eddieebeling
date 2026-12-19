import NavLink from "./NavLink.vue";

export default {
  title: "Design System/Nav Link",
  component: NavLink,
  parameters: {
    docs: {
      description: {
        component: [
          "A primary navigation link: secondary text color, action color on hover and focus.",
          "",
          "**Use it** only inside the site header's navigation, one per page section.",
          "",
          "**Use something else for** links anywhere else (`TextLink`) and actions (`Button`).",
          "",
          "**Accessibility:** the slot text is the accessible name. It adds no ARIA of its own, so it belongs inside a labeled `<nav>` landmark, as in `SiteHeader`.",
        ].join("\n"),
      },
    },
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

import TextLink from "./TextLink.vue";

export default {
  title: "Design System/Text Links",
  component: TextLink,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    href: { control: "text" },
    icon: { control: "text" },
    external: { control: "boolean", description: "Opens in a new tab with rel=\"noreferrer\"" },
  },
  args: {
    label: "Get in touch",
    href: "#contact",
    icon: "↗",
    external: false,
  },
  render: (args) => ({
    components: { TextLink },
    setup: () => ({ args }),
    template: `<TextLink v-bind="args">{{ args.label }}</TextLink>`,
  }),
};

export const Default = {};

export const External = {
  args: {
    label: "View GitHub",
    href: "https://github.com/eddieebeling",
    external: true,
  },
};

export const WithoutIcon = {
  args: {
    label: "Read more",
    icon: "",
  },
};

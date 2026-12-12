import { expect, within } from "storybook/test";
import TextLink from "./TextLink.vue";
import { useSiteContentStore } from "~/stores/siteContent";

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
  render: (args) => ({
    components: { TextLink },
    setup() {
      useSiteContentStore().setContent({ ui: { newTabLabel: "(opens in new tab)" } });
      return { args };
    },
    template: `<TextLink v-bind="args">{{ args.label }}</TextLink>`,
  }),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link");

    // The arrow is hidden; screen readers hear that the link opens a new tab.
    await expect(link).toHaveAccessibleName("View GitHub (opens in new tab)");
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

export const WithoutIcon = {
  args: {
    label: "Read more",
    icon: "",
  },
};

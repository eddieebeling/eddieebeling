import { expect, within } from "storybook/test";
import TextLink from "./TextLink.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

const github = portfolio.contact.socialLinks.find((link) => link.label === "GitHub");
const contactLink = portfolio.navigation.links.find((link) => link.id === "contact");

export default {
  title: "Design System/Text Link",
  component: TextLink,
  parameters: {
    docs: {
      description: {
        component: [
          "A text link for secondary actions and links out. `variant` sets the look: `default` is the underlined call-to-action link, `plain` drops the underline and takes the surrounding color and size (the footer links), and `accent` is `plain` in the accent color (the contact section's social links).",
          "",
          "**Use it for** every text link that isn't the section's main action or the header navigation. If no variant fits, add one here rather than writing `<a>` markup in a component.",
          "",
          "**Use something else for** the main action in a section (`Button`) and the header navigation (`NavLink`).",
          "",
          "**Accessibility:** the slot text is the accessible name and the `icon` is `aria-hidden`. When several links share visible text, such as a \"View project\" link on every project, give each an `srContext` (for example the project's title): screen readers hear it after the visible text, so every link has its own name. Don't hand-write `sr-only` spans inside the link text. `external` opens a new tab with `rel=\"noreferrer\"` and adds the `ui.newTabLabel` text (\"(opens in new tab)\") for screen readers. That text comes from the content store, so a story that renders an external link calls `usePortfolioContent()`.",
        ].join("\n"),
      },
    },
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    href: { control: "text" },
    icon: { control: "text" },
    external: { control: "boolean", description: "Opens in a new tab with rel=\"noreferrer\"" },
    srContext: { control: "text", description: "Text only screen readers hear, after the visible text" },
    variant: { control: "inline-radio", options: ["default", "plain", "accent"], description: "plain and accent drop the underline and inherit the surrounding size" },
  },
  args: {
    label: portfolio.hero.actions.experience,
    href: "#experience",
    icon: portfolio.ui.downArrowIcon,
    external: false,
    variant: "default",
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
    label: portfolio.hero.actions.github,
    href: github.href,
    external: true,
  },
  render: (args) => ({
    components: { TextLink },
    setup() {
      usePortfolioContent();
      return { args };
    },
    template: `<TextLink v-bind="args">{{ args.label }}</TextLink>`,
  }),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link");

    // The arrow is hidden; screen readers hear that the link opens a new tab.
    await expect(link).toHaveAccessibleName(`${portfolio.hero.actions.github} ${portfolio.ui.newTabLabel}`);
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

export const WithoutIcon = {
  args: {
    label: contactLink.label,
    href: `#${contactLink.id}`,
    icon: "",
  },
};

// As in the site footer: takes the color and size of the text around it.
export const Plain = {
  args: {
    label: portfolio.footer.backToTop,
    href: "#top",
    icon: portfolio.ui.upArrowIcon,
    variant: "plain",
  },
};

// As in the contact section's social links.
export const Accent = {
  args: {
    label: github.label,
    href: github.href,
    icon: portfolio.ui.externalLinkIcon,
    external: true,
    variant: "accent",
  },
  render: External.render,
};

// Several links with the same visible text: each gets its own name from
// srContext. The labels here are placeholders that only demonstrate the prop.
export const WithScreenReaderContext = {
  args: {
    label: "View project",
    href: "#",
    icon: "",
    srContext: "Project one",
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link");

    await expect(link).toHaveTextContent(/^View project\s*Project one$/);
    await expect(link).toHaveAccessibleName("View project Project one");
  },
};

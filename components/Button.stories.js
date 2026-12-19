import { expect, fn, userEvent, within } from "storybook/test";
import Button from "./Button.vue";
import NavLink from "./NavLink.vue";
import SectionLabel from "./SectionLabel.vue";
import TextLink from "./TextLink.vue";

export default {
  title: "Design System/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component: [
          "The site's call-to-action button. Renders a `<button>` (`type=\"button\"` by default), or an `<a>` when `href` is set.",
          "",
          "**Use it for** the one main action in a section: submitting the contact form, or jumping from the hero to Experience.",
          "",
          "**Use something else for** secondary links and links out (`TextLink`) and the header navigation (`NavLink`). Keep to one Button per section.",
          "",
          "**Accessibility:** the slot text is the accessible name; the `icon` is decorative and `aria-hidden`, so an icon-only Button needs an `aria-label`. `disabled` disables a `<button>`; on a link it sets `aria-disabled=\"true\"`, takes it out of the tab order and ignores clicks. Focus shows the shared focus ring.",
        ].join("\n"),
      },
    },
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Default slot content" },
    variant: { control: "select", options: ["primary"] },
    type: { control: "select", options: ["button", "submit", "reset"] },
    href: { control: "text" },
    icon: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "View my work",
    variant: "primary",
    type: "button",
    href: "",
    icon: "↗",
    disabled: false,
  },
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: `<Button v-bind="args">{{ args.label }}</Button>`,
  }),
};

export const Primary = {};

export const AsLink = {
  args: {
    label: "Explore experience",
    href: "#experience",
    icon: "↓",
  },
};

export const Disabled = {
  args: {
    label: "Disabled",
    icon: "",
    disabled: true,
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Disabled" });

    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();

    // The disabled state must look different from Primary.
    const style = getComputedStyle(button);
    await expect(style.cursor).toBe("not-allowed");
    await expect(Number(style.opacity)).toBeLessThan(1);
  },
};

export const IconOnly = {
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: `<Button v-bind="args" aria-label="Open project details" />`,
  }),
};

export const Showcase = {
  render: () => ({
    components: { Button, SectionLabel, TextLink },
    template: `
      <div style="display: grid; gap: 2rem; min-width: min(100%, 42rem);">
        <div>
          <SectionLabel as="p">Action styles</SectionLabel>
          <h2>Buttons and links</h2>
          <p>Shared action patterns across the portfolio, previewed in the active theme.</p>
        </div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
          <Button icon="↗">View my work</Button>

          <TextLink href="#contact" icon="↗">Get in touch</TextLink>
        </div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
          <Button disabled>Disabled</Button>
          <Button icon="↗" aria-label="Open project details" />
        </div>
      </div>
    `,
  }),
};

export const FocusRing = {
  render: () => ({
    components: { Button, NavLink, TextLink },
    template: `
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 2rem;">
        <Button>Button</Button>
        <Button href="#experience">Button link</Button>
        <TextLink href="#contact">Text link</TextLink>
        <NavLink href="#about">Nav link</NavLink>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const controls = [
      canvas.getByRole("button", { name: "Button" }),
      canvas.getByRole("link", { name: "Button link" }),
      canvas.getByRole("link", { name: "Text link" }),
      canvas.getByRole("link", { name: "Nav link" }),
    ];
    const ring = (element) => {
      const style = getComputedStyle(element);
      return `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} ${style.outlineOffset}`;
    };

    // Every control shows the same keyboard focus ring.
    let expected;
    for (const control of controls) {
      await userEvent.tab();
      await expect(control).toHaveFocus();
      await expect(control.matches(":focus-visible")).toBe(true);
      expected ??= ring(control);
      await expect(ring(control)).toBe(expected);
    }
    await expect(expected).toMatch(/^solid 2px /);
  },
};

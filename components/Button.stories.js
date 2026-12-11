import { expect, fn, userEvent, within } from "storybook/test";
import Button from "./Button.vue";
import TextLink from "./TextLink.vue";

export default {
  title: "Design System/Buttons",
  component: Button,
  parameters: {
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
    components: { Button, TextLink },
    template: `
      <div style="display: grid; gap: 2rem; min-width: min(100%, 42rem);">
        <div>
          <p class="section-label">Action styles</p>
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

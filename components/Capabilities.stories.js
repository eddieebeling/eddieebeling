import { expect, userEvent, within } from "storybook/test";
import Capabilities from "./Capabilities.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

const controls = portfolio.capabilitiesControls;

export default {
  title: "Patterns/Capabilities",
  component: Capabilities,
  parameters: {
    docs: {
      description: {
        component: [
          "The scrolling strip of capabilities under the hero. Its copy comes from `capabilities`, `capabilitiesLabel` and `capabilitiesControls` in the content.",
          "",
          "**Use it** once, between the hero and the About section.",
          "",
          "**Use something else for** a list people need to read at their own pace (`TechnologyGrid`).",
          "",
          "**Accessibility:** screen readers get one labeled list; the looping copy is `aria-hidden`. A pause/play button stops the motion (WCAG 2.2.2), and its `aria-label` switches between the pause and play wording. Hovering also pauses it. With reduced motion the animation stops, the button is hidden and the items wrap.",
        ].join("\n"),
      },
    },
    layout: "fullscreen",
  },
};

const render = () => ({
  components: { Capabilities },
  setup() {
    usePortfolioContent();
  },
  template: "<Capabilities />",
});

export const Default = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Screen readers get one list; the looping copy is hidden.
    await expect(canvas.getAllByRole("list")).toHaveLength(1);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(portfolio.capabilities.length);
  },
};

export const PauseAndPlay = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const track = canvasElement.querySelector(".capabilities__track");
    const pause = canvas.getByRole("button", { name: controls.pause });

    await expect(getComputedStyle(track).animationPlayState).toBe("running");

    await userEvent.click(pause);
    const play = canvas.getByRole("button", { name: controls.play });
    await expect(play).toBe(pause);
    await userEvent.unhover(play);
    await expect(getComputedStyle(track).animationPlayState).toBe("paused");

    await userEvent.click(play);
    await userEvent.unhover(play);
    await expect(canvas.getByRole("button", { name: controls.pause })).toBeInTheDocument();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");
  },
};

export const PauseAndPlayWithKeyboard = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const track = canvasElement.querySelector(".capabilities__track");
    const pause = canvas.getByRole("button", { name: controls.pause });

    await userEvent.tab();
    await expect(pause).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");

    await userEvent.keyboard("{Enter}");
    const play = canvas.getByRole("button", { name: controls.play });
    await expect(play).toBe(pause);
    await expect(play).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("paused");

    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("button", { name: controls.pause })).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");
  },
};

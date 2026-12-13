import { expect, userEvent, within } from "storybook/test";
import Capabilities from "./Capabilities.vue";
import { useSiteContentStore } from "~/stores/siteContent";

const storyContent = {
  capabilities: [
    "Front-end architecture",
    "Design token systems",
    "Product & app design",
    "Rapid prototyping",
    "Web accessibility",
    "NPM package development",
    "GitHub Actions automation",
    "Google Analytics",
  ],
  capabilitiesLabel: "Capabilities",
  capabilitiesControls: {
    pause: "Pause capabilities",
    play: "Play capabilities",
  },
};

export default {
  title: "Patterns/Capabilities",
  component: Capabilities,
  parameters: {
    layout: "fullscreen",
  },
};

const render = () => ({
  components: { Capabilities },
  setup() {
    const siteContent = useSiteContentStore();
    siteContent.setContent(storyContent);
  },
  template: "<Capabilities />",
});

export const Default = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Screen readers get one list; the looping copy is hidden.
    await expect(canvas.getAllByRole("list")).toHaveLength(1);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(storyContent.capabilities.length);
  },
};

export const PauseAndPlay = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const track = canvasElement.querySelector(".capabilities__track");
    const pause = canvas.getByRole("button", { name: "Pause capabilities" });

    await expect(getComputedStyle(track).animationPlayState).toBe("running");

    await userEvent.click(pause);
    const play = canvas.getByRole("button", { name: "Play capabilities" });
    await expect(play).toBe(pause);
    await userEvent.unhover(play);
    await expect(getComputedStyle(track).animationPlayState).toBe("paused");

    await userEvent.click(play);
    await userEvent.unhover(play);
    await expect(canvas.getByRole("button", { name: "Pause capabilities" })).toBeInTheDocument();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");
  },
};

export const PauseAndPlayWithKeyboard = {
  render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const track = canvasElement.querySelector(".capabilities__track");
    const pause = canvas.getByRole("button", { name: "Pause capabilities" });

    await userEvent.tab();
    await expect(pause).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");

    await userEvent.keyboard("{Enter}");
    const play = canvas.getByRole("button", { name: "Play capabilities" });
    await expect(play).toBe(pause);
    await expect(play).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("paused");

    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("button", { name: "Pause capabilities" })).toHaveFocus();
    await expect(getComputedStyle(track).animationPlayState).toBe("running");
  },
};

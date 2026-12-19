// Removes build diagnostics from the static Storybook before it's published.
// @storybook-vue/nuxt writes its Vite configs to <output>/logs/ on every
// build, with no setting to turn that off. They hold the full build
// configuration and file paths, and the published Storybook doesn't use them.
import { rm } from "node:fs/promises";

await rm("dist/storybook/logs", { recursive: true, force: true });

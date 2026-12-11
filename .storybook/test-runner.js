import { getStoryContext } from "@storybook/test-runner";
import { checkA11y, configureAxe, injectAxe } from "axe-playwright";

// Runs axe against every story after it renders. A story can turn off
// specific rules with `parameters.a11y.config.rules`, the same setting the
// Storybook a11y panel reads. Every exception should name the issue that
// will remove it.
export default {
  async preVisit(page) {
    await injectAxe(page);
  },
  async postVisit(page, context) {
    const storyContext = await getStoryContext(page, context);
    const a11y = storyContext.parameters?.a11y ?? {};

    if (a11y.disable) return;

    await configureAxe(page, { rules: a11y.config?.rules ?? [] });
    await checkA11y(page, "#storybook-root", {
      detailedReport: true,
      detailedReportOptions: { html: true },
      axeOptions: a11y.options,
    });
  },
};

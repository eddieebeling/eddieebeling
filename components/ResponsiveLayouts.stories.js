import HeroSection from "./HeroSection.vue";
import SectionLabel from "./SectionLabel.vue";
import TechnologyGrid from "./TechnologyGrid.vue";
import { portfolio, usePortfolioContent } from "../.storybook/portfolio";

const responsiveTemplate = `
  <div style="min-height: 100vh; padding: 2rem 0; background: var(--ee-theme-surface-page);">
    <div class="shell">
      <SectionLabel as="p">Responsive layouts</SectionLabel>
      <p style="max-width: 36rem; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-supporting); line-height: 1.75;">
        Resize the Storybook viewport to inspect how the portfolio adapts from desktop to mobile.
      </p>
    </div>

    <HeroSection />

    <div class="shell">
      <SectionLabel as="p">Grid behavior</SectionLabel>
      <TechnologyGrid :items="technologies.items" :aria-label="technologies.ariaLabel" />
    </div>
  </div>
`;

export default {
  title: "Patterns/Responsive Layouts",
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

const createStory = (viewport) => ({
  parameters: {
    viewport: {
      defaultViewport: viewport,
    },
  },
  render: () => ({
    components: { HeroSection, SectionLabel, TechnologyGrid },
    setup() {
      usePortfolioContent();
      return { technologies: portfolio.technologies };
    },
    template: responsiveTemplate,
  }),
});

export const Desktop = createStory("desktop");
export const Mobile = createStory("mobile1");

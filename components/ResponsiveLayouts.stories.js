const responsiveTemplate = `
  <div style="min-height: 100vh; padding: 2rem 0; background: var(--ee-theme-surface-page);">
    <div class="shell">
      <p class="section-label">Responsive layouts</p>
      <p style="max-width: 36rem; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-supporting); line-height: 1.75;">
        Resize the Storybook viewport to inspect how the portfolio adapts from desktop to mobile.
      </p>
    </div>

    <section class="hero shell" style="min-height: 0;">
      <div class="hero__copy">
        <p class="eyebrow"><span class="eyebrow__dot" /> Responsive hero</p>
        <h1>Clear layouts at every <em>size.</em></h1>
        <p class="hero__intro">The hero stacks its content and visual on narrow screens while preserving the same hierarchy and spacing rhythm.</p>
        <div class="hero__actions"><a class="button button--primary" href="#responsive">Explore layout <span class="button__icon" aria-hidden="true">↓</span></a></div>
      </div>
      <div class="hero__visual" aria-label="Responsive hero visual">
        <div class="hero__orbit hero__orbit--one" /><div class="hero__orbit hero__orbit--two" />
        <div class="hero__portrait-frame"><img src="/eddie-ebeling.jpg" alt="Eddie Ebeling" class="hero__portrait" /></div>
      </div>
    </section>

    <section class="technologies shell">
      <div class="section-label">Grid behavior</div>
      <div class="technologies__list">
        <span v-for="(technology, index) in technologies" :key="technology" class="technologies__item"><small class="technologies__index">{{ String(index + 1).padStart(2, '0') }}</small>{{ technology }}</span>
      </div>
    </section>
  </div>
`;

const technologies = ["Vue", "Nuxt", "Pinia", "Vite", "Storybook", "Netlify"];

export default {
  title: "Patterns/Responsive Layouts",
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
    setup() {
      return { technologies };
    },
    template: responsiveTemplate,
  }),
});

export const Desktop = createStory("desktop");
export const Mobile = createStory("mobile1");

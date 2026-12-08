const buttonShowcase = `
  <div style="display: grid; gap: 2rem; min-width: min(100%, 42rem);">
    <div>
      <p class="section-label">Action styles</p>
      <h2>Buttons and links</h2>
      <p>Shared action patterns across the portfolio, previewed in the active theme.</p>
    </div>

    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
      <button class="button button--primary" type="button">
        View my work
        <span class="button__icon" aria-hidden="true">↗</span>
      </button>

      <a class="text-link" href="#contact">
        Get in touch
        <span class="text-link__icon" aria-hidden="true">↗</span>
      </a>
    </div>

    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
      <button class="button button--primary" type="button" disabled>
        Disabled
      </button>

      <button class="button button--primary" type="button" aria-label="Open project details">
        <span class="button__icon" aria-hidden="true">↗</span>
      </button>
    </div>
  </div>
`;

export default {
  title: "Design System/Buttons",
  parameters: {
    layout: "centered",
  },
};

export const Showcase = {
  render: () => ({
    template: buttonShowcase,
  }),
};

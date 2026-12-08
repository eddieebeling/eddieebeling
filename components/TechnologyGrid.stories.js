const technologies = [
  "Vue",
  "Nuxt",
  "Pinia",
  "Vite",
  "Storybook",
  "Netlify",
  "Style Dictionary",
  "Codex",
  "Figma",
  "Claude Design",
];

const technologyGridTemplate = `
  <section class="technologies shell">
    <div class="section-label">02 / Preferred technologies</div>
    <div class="technologies__heading">
      <h2>A <span>Vue-first</span> toolkit for thoughtful digital products.</h2>
      <p>
        I use these tools to bring digital experiences from concept to production, shaping everything from design systems and interfaces to accessible, maintainable code.
      </p>
    </div>
    <div class="technologies__list" aria-label="Preferred technologies">
      <span v-for="(technology, index) in technologies" :key="technology" class="technologies__item">
        <small class="technologies__index">{{ String(index + 1).padStart(2, '0') }}</small>
        {{ technology }}
      </span>
    </div>
  </section>
`;

export default {
  title: "Patterns/Technology Grid",
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  render: () => ({
    setup() {
      return { technologies };
    },
    template: technologyGridTemplate,
  }),
};

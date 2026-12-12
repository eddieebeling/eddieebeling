import Eyebrow from "./Eyebrow.vue";
import SectionLabel from "./SectionLabel.vue";
import TextLink from "./TextLink.vue";

const typographyShowcase = `
  <div style="display: grid; gap: 3rem; width: min(100%, 64rem);">
    <div>
      <SectionLabel as="p">Typography</SectionLabel>
      <h1>Thoughtful digital experiences.</h1>
      <p style="max-width: 38rem; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-body); line-height: 1.75;">
        A practical type system for clear product stories, professional details, and expressive editorial moments.
      </p>
    </div>

    <div style="display: grid; gap: 1.5rem;">
      <h2>Headings that create rhythm</h2>
      <h3 style="margin: 0; color: var(--ee-theme-text-primary); font-size: var(--ee-theme-font-size-emphasis); font-weight: 400; letter-spacing: -.03em;">
        Supporting heading for a focused section
      </h3>
      <p style="margin: 0; max-width: 42rem; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-body); line-height: 1.85;">
        Body copy stays comfortable to read while secondary text helps establish hierarchy. The same tokens carry through both themes.
      </p>
    </div>

    <div style="display: grid; gap: 1rem;">
      <Eyebrow>Eyebrow / supporting label</Eyebrow>
      <p style="margin: 0; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-supporting); line-height: 1.75;">
        Supporting text for short descriptions, context, and form guidance.
      </p>
      <p style="margin: 0; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta); line-height: 1.55;">
        Metadata · Scottsdale, AZ · 2026
      </p>
      <TextLink href="#typography" icon="↗">Read more</TextLink>
    </div>
  </div>
`;

export default {
  title: "Design System/Typography",
  parameters: {
    layout: "centered",
  },
};

export const Showcase = {
  render: () => ({
    components: { Eyebrow, SectionLabel, TextLink },
    template: typographyShowcase,
  }),
};

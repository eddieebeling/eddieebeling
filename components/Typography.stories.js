import baseTheme from "../tokens/base.json";
import { portfolio } from "../.storybook/portfolio";
import Eyebrow from "./Eyebrow.vue";
import SectionLabel from "./SectionLabel.vue";
import TextLink from "./TextLink.vue";

// Every value below is a token from tokens/base.json or the theme files, or a
// size() step (one unit is 0.5rem, as in assets/css/_functions.scss), so the
// story can only show typography the system actually has.
const token = (name) => `var(--ee-theme-${name})`;
const size = (units) => `${units / 2}rem`;

// The type scale is read from tokens/base.json, so a new token shows up here.
const scale = (group) => Object.keys(baseTheme.theme[group]).map((name) => ({ name, variable: `--ee-theme-${group}-${name}` }));
const fontSizes = scale("font-size");
const lineHeights = scale("line-height").filter(({ name }) => name !== "none");
const letterSpacings = scale("letter-spacing");

const linkedIn = portfolio.contact.socialLinks.find((link) => link.label === "LinkedIn");

const styles = {
  page: { display: "grid", gap: token("space-section-sm"), width: `min(100%, ${size(128)})` },
  stack: (gap) => ({ display: "grid", gap: token(`space-${gap}`) }),
  secondary: (fontSize, lineHeight) => ({ margin: 0, maxWidth: size(84), color: token("text-secondary"), fontSize: token(`font-size-${fontSize}`), lineHeight: token(`line-height-${lineHeight}`) }),
  subheading: { margin: 0, color: token("text-primary"), fontSize: token("font-size-emphasis"), lineHeight: token("line-height-snug"), letterSpacing: token("letter-spacing-tight"), fontWeight: 400 },
  row: { display: "grid", gridTemplateColumns: `minmax(${size(28)}, 1fr) minmax(0, 3fr)`, gap: token("space-xl"), alignItems: "baseline", paddingBottom: token("space-lg"), borderBottom: `1px solid ${token("border-subtle")}` },
  code: { overflowWrap: "anywhere", color: token("text-secondary"), fontSize: token("font-size-meta") },
  sample: (property, variable) => ({
    margin: 0,
    color: token("text-primary"),
    [property]: `var(${variable})`,
    // One clipped line is enough to compare sizes; line heights need a few wrapped lines to show.
    ...(property === "lineHeight" ? { maxWidth: size(40) } : { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }),
  }),
};

const typographyShowcase = `
  <div :style="styles.page">
    <div :style="styles.stack('xxl')">
      <SectionLabel as="p">Typography</SectionLabel>
      <Eyebrow dot>{{ copy.hero.eyebrow }}</Eyebrow>
      <h1 style="margin: 0;">{{ copy.hero.heading.lead }} <em>{{ copy.hero.heading.emphasis }}</em></h1>
      <p :style="styles.secondary('body', 'loose')">{{ copy.hero.intro }}</p>
    </div>

    <div :style="styles.stack('xxl')">
      <h2 style="margin: 0;">{{ copy.technologies.heading.lead }} <span>{{ copy.technologies.heading.emphasis }}</span> {{ copy.technologies.heading.tail }}</h2>
      <h3 :style="styles.subheading">{{ copy.about.heading }}</h3>
      <p :style="styles.secondary('body', 'loose')">{{ copy.about.paragraphs[0] }}</p>
    </div>

    <div :style="styles.stack('xl')">
      <p :style="styles.secondary('supporting', 'loose')">{{ copy.technologies.description }}</p>
      <p :style="styles.secondary('meta', 'relaxed')">{{ copy.hero.note.prefix }} {{ copy.hero.note.company }} · {{ copy.hero.note.location }}</p>
      <div><TextLink :href="linkedIn.href" :icon="copy.ui.externalLinkIcon" external>{{ copy.about.linkedInLabel }}</TextLink></div>
    </div>
  </div>
`;

const scaleRows = (items, property) => `
  <div v-for="item in ${items}" :key="item.name" :style="styles.row">
    <code :style="styles.code">{{ item.variable }}</code>
    <p :style="styles.sample('${property}', item.variable)">{{ copy.about.heading }}</p>
  </div>
`;

const typeScale = `
  <div :style="styles.page">
    <section :style="styles.stack('lg')">
      <SectionLabel as="p">Font sizes</SectionLabel>
      ${scaleRows("fontSizes", "fontSize")}
    </section>
    <section :style="styles.stack('lg')">
      <SectionLabel as="p">Line heights</SectionLabel>
      ${scaleRows("lineHeights", "lineHeight")}
    </section>
    <section :style="styles.stack('lg')">
      <SectionLabel as="p">Letter spacing</SectionLabel>
      ${scaleRows("letterSpacings", "letterSpacing")}
    </section>
  </div>
`;

const render = (template) => () => ({
  components: { Eyebrow, SectionLabel, TextLink },
  setup: () => ({ copy: portfolio, linkedIn, styles, fontSizes, lineHeights, letterSpacings }),
  template,
});

export default {
  title: "Design System/Typography",
  tags: ["!autodocs"],
  parameters: {
    layout: "padded",
  },
};

export const Showcase = {
  render: render(typographyShowcase),
};

export const Scale = {
  render: render(typeScale),
};

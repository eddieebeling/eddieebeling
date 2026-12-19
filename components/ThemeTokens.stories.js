import { onBeforeUnmount, onMounted, ref } from "vue";
import baseTheme from "../tokens/base.json";
import darkTheme from "../tokens/dark.json";
import lightTheme from "../tokens/light.json";
import SectionLabel from "./SectionLabel.vue";

const tokenVariable = (name) => `--ee-theme-${name}`;

const flattenTokens = (tokens, parent = "") =>
  Object.entries(tokens).reduce((flattened, [key, token]) => {
    const name = parent ? `${parent}-${key}` : key;

    if (token && typeof token === "object" && "value" in token) {
      flattened[tokenVariable(name)] = token.value;
    } else if (token && typeof token === "object") {
      Object.assign(flattened, flattenTokens(token, name));
    }

    return flattened;
  }, {});

const rawTokenValues = {
  dark: { ...flattenTokens(baseTheme.theme), ...flattenTokens(darkTheme.theme) },
  light: { ...flattenTokens(baseTheme.theme), ...flattenTokens(lightTheme.theme) },
};

const tokenGroups = [
  {
    title: "Surfaces",
    tokens: [
      "surface-page",
      "surface-raised",
      "surface-strip",
      "surface-visual",
    ],
  },
  {
    title: "Text and accents",
    tokens: [
      "text-primary",
      "text-secondary",
      "text-label",
      "accent",
      "accent-emphasis",
      "action",
    ],
  },
  {
    title: "Borders and visuals",
    tokens: [
      "border-subtle",
      "border-link",
      "border-control",
      "visual-shadow",
      "visual-glow",
      "contact-glow",
    ],
  },
];

const typeTokens = [
  "font-display",
  "font-body",
  "font-size-display-hero",
  "font-size-display-section",
  "font-size-body",
  "font-size-supporting",
  "font-size-meta",
  "font-size-label",
  "font-size-emphasis",
  "font-size-symbol",
  "line-height-display",
  "line-height-heading",
  "line-height-tight",
  "line-height-snug",
  "line-height-relaxed",
  "line-height-loose",
  "letter-spacing-tightest",
  "letter-spacing-tighter",
  "letter-spacing-tight",
  "letter-spacing-wide",
  "letter-spacing-wider",
  "letter-spacing-widest",
  "duration-base",
];

const spaceTokens = [
  "space-sm",
  "space-md",
  "space-default",
  "space-lg",
  "space-xl",
  "space-xxl",
  "space-jumbo",
  "space-section-sm",
  "space-section-md",
  "space-section-lg",
  "space-section-xl",
];

const tokenLabel = (name) => name.replaceAll("-", " ");

const themeTokensTemplate = `
  <div style="display: grid; gap: 3rem; padding: 3rem; min-height: 100vh; background: var(--ee-theme-surface-page); color: var(--ee-theme-text-primary);">
    <div style="max-width: 48rem;">
      <SectionLabel as="p">Theme tokens</SectionLabel>
      <h1>Semantic design decisions.</h1>
      <p style="color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-body); line-height: 1.75;">
        Use the toolbar to compare the live values for every token across the Light and Dark themes.
      </p>
    </div>

    <section v-for="group in tokenGroups" :key="group.title" style="display: grid; gap: 1rem;">
      <SectionLabel as="p">{{ group.title }}</SectionLabel>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: .75rem;">
        <div
          v-for="name in group.tokens"
          :key="name"
          style="display: grid; grid-template-columns: 2.5rem 1fr; gap: .75rem; align-items: center; padding: .75rem; border: 1px solid var(--ee-theme-border-subtle); background: var(--ee-theme-surface-raised);"
        >
          <span :style="{ width: '2rem', height: '2rem', background: tokenValues[tokenVariable(name)], border: '1px solid var(--ee-theme-border-subtle)' }" aria-hidden="true"></span>
          <span style="display: grid; gap: .2rem; min-width: 0;">
            <strong style="font-size: var(--ee-theme-font-size-supporting); text-transform: capitalize;">{{ tokenLabel(name) }}</strong>
            <code style="overflow-wrap: anywhere; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta);">{{ tokenVariable(name) }}</code>
            <span style="overflow-wrap: anywhere; color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-meta);">{{ tokenValues[tokenVariable(name)] || 'Reading value…' }}</span>
          </span>
        </div>
      </div>
    </section>

    <section style="display: grid; gap: 1rem;">
      <SectionLabel as="p">Spacing scale</SectionLabel>
      <div style="display: grid; gap: .75rem;">
        <div v-for="name in spaceTokens" :key="name" style="display: grid; grid-template-columns: minmax(12rem, 1fr) minmax(6rem, 1fr) minmax(12rem, 2fr); gap: 1rem; align-items: center;">
          <code style="overflow-wrap: anywhere; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta);">{{ tokenVariable(name) }}</code>
          <span style="color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-meta);">{{ tokenValues[tokenVariable(name)] || 'Reading value…' }}</span>
          <span :style="{ display: 'block', width: 'var(' + tokenVariable(name) + ')', height: '.75rem', background: 'var(--ee-theme-accent)' }" aria-hidden="true"></span>
        </div>
      </div>
    </section>

    <section style="display: grid; gap: 1rem;">
      <SectionLabel as="p">Typography values</SectionLabel>
      <div style="display: grid; gap: .75rem;">
        <div v-for="name in typeTokens" :key="name" style="display: grid; grid-template-columns: minmax(12rem, 1fr) minmax(12rem, 2fr); gap: 1rem; padding: .75rem 0; border-bottom: 1px solid var(--ee-theme-border-subtle);">
          <code style="overflow-wrap: anywhere; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta);">{{ tokenVariable(name) }}</code>
          <span style="overflow-wrap: anywhere; color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-meta);">{{ tokenValues[tokenVariable(name)] || 'Reading value…' }}</span>
        </div>
      </div>
    </section>
  </div>
`;

export default {
  title: "Design System/Theme Tokens",
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
  },
};

export const Showcase = {
  render: () => ({
    components: { SectionLabel },
    setup() {
      const tokenValues = ref({});
      let observer;

      const readTokens = () => {
        if (typeof document === "undefined") return;

        const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
        tokenValues.value = rawTokenValues[theme];
      };

      onMounted(() => {
        readTokens();
        observer = new MutationObserver(readTokens);
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });
      });

      onBeforeUnmount(() => observer?.disconnect());

      return {
        tokenGroups,
        typeTokens,
        spaceTokens,
        tokenValues,
        tokenVariable,
        tokenLabel,
      };
    },
    template: themeTokensTemplate,
  }),
};

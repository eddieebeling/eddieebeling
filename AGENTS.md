# AGENTS.md

## Project overview

This repository contains Eddie Ebeling's personal portfolio website. It is a static Nuxt 3 site built with Vue 3 and JavaScript, intended for deployment to Netlify at `eddieebeling.com`.

The site showcases Eddie's experience, preferred technologies, and professional background. Keep the overall voice clear, thoughtful, polished, and practical. The visual direction is inspired by Eddie's portrait: dark, editorial, high-contrast, with blue, violet, and electric accent colors.

## Technology and architecture

- Nuxt 3 with Vue 3.
- Nuxt Content for Markdown-based site content.
- Pinia for the runtime content store (`stores/siteContent.js`) and theme state (`stores/theme.js`, which saves the visitor's choice to `localStorage` under `ee-theme`).
- Storybook for isolated Vue component development and Light/Dark theme previews.
- Use JavaScript and Vue SFCs. Do not introduce TypeScript.
- In Vue SFCs, keep the `<template>` block before the `<script setup>` block, followed by an optional `<style lang="scss">` block.
- Page routes live in `pages/`.
- Global styling (base elements, layout utilities, the site header layout, and the About, Technologies and Experience page sections) lives in `assets/css/main.scss`. Components own their styles in their SFC: UI pieces such as `Button`, `TextLink`, `FormField`, `SectionLabel`, `Eyebrow` and `ThemeToggle`, and page sections such as `HeroSection`, `ContactSection` and `SiteFooter`. New page sections are components in `components/`, with their own styles and a `Patterns/` story, like `HeroSection` and `ContactSection`. Build a section's heading with `SectionHeading` and its rows with `ListRow` (or a component that wraps it, like `ExperienceItem`). The About, Technologies and Experience sections still live in `pages/index.vue` and `main.scss`, which keep only their section-specific overrides; don't add new sections there.
- Static assets live in `public/`.
- Nuxt configuration lives in `nuxt.config.js`.
- The site is statically generated for Netlify.
- The contact form uses Netlify Forms and submits to `/thank-you`.

## Source of truth

When making changes, inspect the current files first and preserve existing user changes. Do not replace the project structure or migrate frameworks unless explicitly requested.

Editable site copy is maintained in `content/portfolio.md`. Nuxt Content loads that document through `server/api/site-content.get.js`, and `stores/siteContent.js` provides it to the Vue components through Pinia. Keep professional details accurate and use Mount Sterling, IL when referring to Dot Foods. Eddie lives in Scottsdale, AZ; do not substitute one location for the other.

Section labels in `sections.*.label` carry the section's number, such as `04 / Let's make something`. Adding, removing or reordering a section means renumbering the labels after it, and giving the section a `navigation.links` entry whose `id` matches the section element's `id`.

When adding or changing editable copy, update `content/portfolio.md` rather than hard-coding it in a component. Keep the existing structured frontmatter shape so the Pinia store and templates remain compatible. The Markdown document is build-time content; do not add client-side CMS database queries unless the rendering architecture is intentionally changed.

## Styling conventions

- Prefer BEM class names for component styles: use blocks such as `hero-section`, `contact-section`, and `site-header`, elements such as `hero-section__copy`, and modifiers such as `button--primary`. Follow the naming rules below.
- Nest related block, element, modifier, and responsive selectors in SCSS when it improves organization. Keep genuinely shared layout utilities such as `shell` and `sr-only` generic in `main.scss`.
- Don't copy another block's styles. If something new needs the layout of an existing component or section, reuse that component, or generalise it (update its props, its uses and its stories in the same change) rather than repeating its rules under a new block. If generalising is too big for the change at hand, say so in the pull request and open an issue.
- Build reusable UI elements as Vue components that keep their BEM styles in an unscoped `<style lang="scss">` block, for example `Button.vue` (`button`, `button--primary`, `button__icon`) and `TextLink.vue` (`text-link`, `text-link__icon`). Use these components instead of repeating their markup in pages or stories. Leave context-specific overrides, such as spacing for a link inside a section, with that section's styles: in the section's component, or in `main.scss` for sections that live in `pages/`. `TextLink` covers every text link: the default underlined link, `variant="plain"` (no underline, inherits the surrounding color and size, as in the footer) and `variant="accent"` (plain, in the accent color, as in the contact section's social links). Add a variant rather than hand-building link markup. When several links share visible text (a "View project" link on every project), give each a `srContext`, such as the project's title, so screen readers hear a distinct name; don't hand-write `sr-only` spans inside a link.
- Component styles load only where the component is rendered, so stories must import and register components such as `Button` and `TextLink` rather than using raw class markup.
- Use semantic CSS custom properties prefixed with `--ee-theme-`. Base tokens that are the same in every theme (`--ee-theme-space-*`, `--ee-theme-font-*` and so on) keep that prefix for now: dropping it would touch every style, so it is a separate decision, not part of the naming rules below.
- Keep values that differ by theme in `tokens/dark.json` and `tokens/light.json`, and values shared by every theme (fonts, font sizes, line heights, letter spacing, durations) in `tokens/base.json`.
- Use the line-height, letter-spacing and duration tokens instead of literal values, and the `$breakpoint-mobile` SCSS variable instead of writing `800px` in media queries.
- Use semantic token names such as `primary`, `secondary`, `action`, `surface`, `border`, `accent`, and `text`; do not name tokens after literal colors.
- Use the SCSS `space($step)` helper for padding, margin, and gaps. Its steps are the `space` tokens in `tokens/base.json`: `none` (0), `sm` (4px), `md` (6px), `default` (8px), `lg` (12px), `xl` (16px), `xxl` (24px), and `jumbo` (32px) for components, and `section-sm` (48px), `section-md` (64px), `section-lg` (96px), and `section-xl` (160px) for page layout. Any other step fails the build. Write a plain `0` for zero.
- Use the SCSS `size($value)` helper for max-width values and fixed sizes. One unit equals `0.5rem`, so `size(2)` equals `1rem`. This covers layout widths, min-heights and grid columns, and fixed-size boxes that hold text (such as the brand mark), so they scale with the visitor's font size. Raw `px` is only for hairline borders, shadows and blurs, and decorative geometry such as the hero orbits, contact rings, dots and icons.
- Both helpers are defined in `assets/css/_functions.scss`; `main.scss` loads it, and component style blocks load it with `@use "~/assets/css/functions" as *;`.
- Use `rem`-based font-size tokens. Avoid odd, arbitrary font-size values.
- Keep the light and dark themes accessible and verify contrast when changing colors.
- Preserve the responsive layout, especially the mobile hero, portrait, orbit decorations, forms, and technology grid.
- Avoid adding border radii to the portrait frame unless explicitly requested.
- Prefer CSS layout, typography, existing assets, and CSS shapes over adding unnecessary imagery or dependencies.

## Naming rules

- **CSS blocks:** a component's BEM block is its file name in kebab case: `HeroSection.vue` → `hero-section`, `ContactSection.vue` → `contact-section`, `TextLink.vue` → `text-link`. Parts of a component are elements of that block, not separate blocks (the contact form is `contact-section__form`, not `contact-form`). Sections that live in `pages/` rather than in a component (`about`, `technologies`, `career`, `legal`) are named after the section.
- **Story titles:** a component's story title is its singular name in title case under `Design System/` (reusable UI pieces) or `Patterns/` (page sections and larger compositions), for example `Design System/Text Link` and `Patterns/Site Header`. Stories that document a topic rather than one component, such as `Design System/Typography` and `Design System/Theme Tokens`, are named after the topic.
- **Props:** one meaning per prop name. `label` is visible label text (as in `FormField`); a name that is only announced to assistive technology is `ariaLabel` (as in `TechnologyGrid`); extra text that screen readers hear after visible text is `srContext` (as in `TextLink`). Name a content key and the prop it feeds the same way.
- **Story copy:** text the site shows comes from `.storybook/portfolio.js`; a story never writes its own version of it. Labels that exist only in Storybook, such as a docs story's section headings or a placeholder that demonstrates one state of a component, may be written in the story.
- **Story layout:** wrappers that exist only in a story, such as a `max-width` that keeps a row readable in the canvas, may use plain `rem` values, because they never reach the site. Use `var(--ee-theme-space-*)` for their gaps and padding.

## Design tokens

Token source files:

- `tokens/base.json` — values shared by every theme, output once under `:root`.
- `tokens/dark.json` — default dark theme.
- `tokens/light.json` — light theme.
- `build.js` — Style Dictionary configuration.

Generated files:

- `assets/css/_tokens-base.scss`
- `assets/css/_tokens-dark.scss`
- `assets/css/_tokens-light.scss`

Never edit generated token files directly. After changing a token source file, run:

```bash
npm run tokens
```

## Commands

Install dependencies:

```bash
npm install
```

Start local development on the default port:

```bash
npm run dev
```

Start local development on another port:

```bash
npm run dev -- --port 3001
```

Start Storybook through the Nuxt development server:

```bash
npm run storybook
```

Storybook is available at `http://localhost:6007/` during development. Its theme toolbar uses the same `assets/css/main.scss` and design tokens as the main site. Component stories live alongside components in `*.stories.js` files.

Each component's story file opens with a usage description in `parameters.docs.description.component`: what the component is for, when to use it, what to use instead, and its accessibility contract. Read it before using or changing a component, and write one for every new component; Storybook shows it, with a generated props table and the stories, on the component's Docs page (autodocs is on for every story file through `tags` in `.storybook/preview.js`). Stories about a topic rather than one component, such as Typography and Theme Tokens, opt out with `tags: ["!autodocs"]`.

When a story needs real site copy, import it from `.storybook/portfolio.js`, which reads the frontmatter of `content/portfolio.md`, instead of copying the text into the story. The production `npm run generate` command also builds Storybook into `dist/storybook` for deployment at `/storybook/`.

Generate the static production site:

```bash
npm run generate
```

The generate command builds the Style Dictionary tokens, runs `nuxt generate`, and copies the result to `dist`.

Nuxt Content uses `better-sqlite3` during generation. The internal `.data/` cache and Nuxt Content SQL dump are generated artifacts and must not be committed or published. `nitro.prerender.ignore` in `nuxt.config.js` keeps every collection's dump (`/__nuxt_content/...`) out of the output, which works because pages load content at build time through `server/api/`; don't query content from the browser without revisiting that. Likewise, `scripts/clean-storybook-output.mjs` removes the Vite config logs that `@storybook-vue/nuxt` writes to `dist/storybook/logs/`. Storybook currently requires Node.js 22.22 or newer through its dependency tree.

Preview the generated site:

```bash
npm run preview
```

Run the Storybook interaction and accessibility tests against the built Storybook in `dist/storybook` (run `npm run build-storybook` or `npm run generate` first; the first run also needs `npx playwright install chromium`):

```bash
npm run test-storybook:ci
```

Each story's `play` function runs as an interaction test, and axe checks every story through `.storybook/test-runner.js`. A story can turn off a specific axe rule with `parameters.a11y.config.rules`. Only do that with a comment naming the GitHub issue that will remove the exception. The Storybook a11y addon shows the same results in the Accessibility panel.

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request and on pushes to `master`: `npm ci`, `git diff --check`, `npm run generate`, then `npm run test-storybook:ci`. Its "Build and test" check and the Netlify deploy preview are both required by the "Protect master" ruleset, so changes reach `master` only through a pull request that passes them. New pull requests open with the checklist in `.github/pull_request_template.md`.

## Netlify

Netlify settings are defined in `netlify.toml`:

- Build command: `npm run generate`
- Publish directory: `dist`
- Node.js version: 22
- Ignore command: `scripts/netlify-ignore.sh` skips a production build when the commits since the last production build change only top-level Markdown files (such as README, CHANGELOG and AGENTS.md), `ds-inspection/` or `.github/`. Markdown under `content/` is site copy and always builds. Deploy Previews always build, so pull requests still report the required deploy preview check. Keep the script's list in step with what the site actually uses.

Do not change the publish directory to `.output/public` unless the copy-to-dist workflow is intentionally removed and the deployment configuration is updated consistently.

## Validation

For changes to site code, styles, tokens, content, or build configuration:

1. Run `git diff --check`.
2. Run `npm run generate`.
3. Run `npm run test-storybook:ci` and fix any failing interaction or accessibility test.
4. Inspect the resulting diff and confirm that generated token files are consistent with the token source changes.

When you add or change interactive behavior in a component, add or update a `play` function in its story that asserts the behavior (for example the disabled `Button` and the Site Header theme toggle stories).

For content changes, confirm the updated copy appears in the generated static HTML and that no `.data/`, `__nuxt_content/` or `storybook/logs/` files are included in the public output.

Every pull request adds its entries to `CHANGELOG.md` under `## Unreleased`, citing its own pull request number, not the issue number (open the pull request first to learn it). The next pull request that edits the CHANGELOG moves merged entries under their merge date (Arizona time).

For styling changes, check both dark and light themes and test narrow mobile widths when possible. Pay particular attention to horizontal overflow, long headings, form controls, orbit decorations, and navigation.

## Git and change scope

- Keep changes focused on the user's request.
- Do not remove or overwrite unrelated work.
- Do not commit, push, or modify remote history unless explicitly requested.
- Do not add secrets, API keys, private contact data, or environment files to the repository.
- Keep generated output such as `dist/` and Nuxt build artifacts out of source changes unless the repository already tracks them intentionally.

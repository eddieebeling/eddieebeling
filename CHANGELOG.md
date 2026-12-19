# Changelog

Notable changes to the eddieebeling.com site and its design system. Each merged pull request gets one entry, newest first, citing its pull request number. The site isn't versioned, so entries are grouped by merge date (Arizona time). A pull request adds its entry under **Unreleased**; the next pull request that edits this file moves it under its merge date.

## Unreleased

### Added
- The 2026-12-19 design system re-inspection: report, work order and updated GARAGE.md. 76/100, up from 63, with six green stations and no reds (#49).

### Changed
- CHANGELOG: the #42 entries moved under 2026-12-19 (#49).

## 2026-12-19

### Added
- `SectionHeading`: a section's numbered label, its `<h2>` and an `intro` paragraph or `aside` slot, in a `split` (two columns) or `spread` layout. The About, Technologies and Experience sections use it, and keep only their own overrides in `main.scss` (#42).
- `ListRow`: a bordered row with meta, an `<h3>` title, an optional detail line and an end column (text or a slot), with an optional hover indent. `ExperienceItem` is now a `ListRow` with role-shaped props (#42).
- `TextLink` takes an `srContext`: text screen readers hear after the visible text, so links that share visible text (a "View project" link on every project) get distinct names (#40).
- Netlify skips a production build when a merge changes only docs: top-level Markdown, `ds-inspection/` or `.github/`. `scripts/netlify-ignore.sh` builds whenever it can't tell, Markdown under `content/` always builds, and Deploy Previews always build, so the required check still reports (#36).
- Storybook Docs pages (`@storybook/addon-docs`, with `autodocs` on every component story) and a usage description for each of the 14 components: what it's for, when to use it, what to use instead, and its accessibility contract (#36).
- A pull request template with a checklist: CHANGELOG entry, both themes, a phone width, `play` tests, usage descriptions, copy in `content/portfolio.md`, and the local build and tests (#36).

### Changed
- AGENTS.md and the `TechnologyGrid` and `ExperienceItem` usage notes point new sections and rows to `SectionHeading` and `ListRow` (#42).
- CHANGELOG: the #41 entries moved under 2026-12-19 (#42).
- CHANGELOG: the #40 entries moved under 2026-12-19 (#41).
- AGENTS.md gains the rules the #9 agent test showed were missing: new page sections are components, don't copy another block's styles (generalise the existing component instead), how section numbers in the labels work, `srContext` for repeated link text, and plain `rem` for story-only wrappers (#40).
- `TechnologyGrid`'s usage description names its alternatives instead of saying "use something else" (#40).
- CHANGELOG: the #36 entries moved under 2026-12-19 (#40).
- README: the Theme tokens section covers `tokens/base.json` and `_tokens-base.scss`, the Netlify section covers the ignore command, and the Project structure matches the repo and links AGENTS.md for conventions (#36).
- CHANGELOG: an entry for every merged pull request since #12, each citing its pull request number (#36).
- The Hero Section story renders inside `<main>`, as on the page, so the orbits no longer overflow the story canvas (#36).
- Layout widths, min-heights and grid columns, and the circles that hold text (the brand mark and the hero stamp), use `size()` instead of `px`, so they scale with the visitor's font size. Raw `px` is left only for borders, shadows and decorative geometry (#35).
- Naming rules in AGENTS.md, applied once: `hero` is now `hero-section`, `contact` and `contact-form` are now `contact-section`, `TechnologyGrid`'s `label` prop is now `ariaLabel`, and story titles are singular (Button, Text Link, Nav Link), with Site Header under Patterns (#35).
- `TextLink` has `plain` and `accent` variants, used by the footer links and the contact section's social links in place of hand-built markup (#35).
- The Site Header, Capabilities and Text Link stories read their copy from `content/portfolio.md` (#35).
- The Typography story uses only token values and the real site copy, and a new Scale story lists every type token from `tokens/base.json` (#35).

### Fixed
- The site no longer publishes Nuxt Content's SQL dumps: `nitro.prerender.ignore` now skips everything under `/__nuxt_content/`, which covers the `heirtag` collection's dump as well as the `content` one (#41).
- The published Storybook no longer includes `storybook/logs/`, the Vite config dumps (with build paths) that `@storybook-vue/nuxt` writes on every build. `scripts/clean-storybook-output.mjs` removes them after `storybook build` (#41).
- The Typography Scale story's section labels use `SectionLabel as="p"`; `h2` isn't one of its allowed elements (#36).
- The hero orbits no longer make the page scroll sideways at desktop widths (1052px wide at 1024, 1304px at 1280). `<main>` clips horizontal overflow at the edge of the window (#35).

## 2026-12-15

### Added
- `/heirtag/support`: a support page for the Heirtag iPhone app, from `content/heirtag/support.md` (#34).

### Changed
- Legal page headings use the type system's supporting heading style in the accent color, and Nuxt Content no longer wraps headings in links to themselves (#34).

## 2026-12-14

### Added
- `/heirtag/privacy`: a privacy policy page for the Heirtag iPhone app, from a new `heirtag` Nuxt Content collection (#33).

### Changed
- Netlify builds production again after the account upgrade (#33).

## 2026-12-13

### Changed
- The theme toggle is a group named "Theme" with two buttons, Dark and Light, whose names never change; `aria-pressed` marks the active one. Keyboard stories cover the toggle and the capabilities pause button (#32).
- Netlify skipped production builds while the account's credits were out (#32).

## 2026-12-12

### Added
- `ds-inspection/`: the 2026-12-12 re-inspection (63/100, up from 50; the Station 5 red light is off), with an updated `GARAGE.md` and a new work order (#23).
- Components for every page pattern: `HeroSection`, `ContactSection`, `SiteFooter`, `ExperienceItem`, `TechnologyGrid`, `FormField`, `SectionLabel`, `Eyebrow` and `ThemeToggle`, each with its own styles and story. Stories read real copy through `.storybook/portfolio.js` (#21, #22).
- A Pinia theme store (`stores/theme.js`) that saves the visitor's theme to `localStorage`, and an inline script that applies it before the first paint (#20).
- A shared focus ring on every interactive element, a disabled `Button` state, and "(opens in new tab)" text on external links (#16).
- A pause control for the capabilities strip (WCAG 2.2.2); the strip also stops with reduced motion. The page exposes banner, main and contentinfo landmarks (#14).

### Changed
- Spacing: padding, margin and gaps now use a `space` scale in `tokens/base.json` (`none`, `sm` 4px, `md` 6px, `default` 8px, `lg` 12px, `xl` 16px, `xxl` 24px, `jumbo` 32px, and `section-sm` 48px through `section-xl` 160px) through a new `space()` SCSS helper that fails the build on any other step. About 50 distinct spacing values snapped to the nearest step, ties rounding up (20px became 24px). `size()` now covers only content widths and fixed sizes (#19).
- `Button` padding is now 16px on all four sides, and the gap between its label and icon is 16px (#19).
- Tokens: `contrast`, `contrast-surface`, `contrast-surface-hover` and `contrast-foreground` are now `action`, `action-surface`, `action-surface-hover` and `action-foreground` (#18).
- Tokens: fonts and font sizes, which never differ by theme, moved from `tokens/dark.json` and `tokens/light.json` to a new `tokens/base.json`, output once under `:root` in `_tokens-base.scss` (#18).
- Line height, letter spacing and transition duration now come from tokens, and media queries use a `$breakpoint-mobile` SCSS variable instead of `800px`. Near-duplicate values were snapped to a scale of 7 line heights (from 10) and 7 letter spacings (from 12), with one duration (from 2). Line breaks are unchanged at 1280px, 375px and 320px (#18).
- The layout uses logical properties (`margin-inline-start`, `inset-inline-end` and so on), and the header and career rows can grow with their content (#17).

### Fixed
- Contact form field borders meet 3:1 non-text contrast (WCAG 1.4.11) in both themes, and the focused field's underline is 2px (#15).

## 2026-12-11

### Added
- CI: a GitHub Actions workflow runs the build, `git diff --check`, and Storybook interaction and axe accessibility tests on every pull request (#13).
- Storybook a11y addon, so the Accessibility panel shows axe results for each story (#13).
- Interaction tests: a disabled `Button` can't be clicked, and the Site Header theme toggle switches `aria-pressed` and `data-theme` (#13).
- `CHANGELOG.md` (#12).
- `ds-inspection/`: the first design system inspection (2026-12-11, 50/100), with the system profile (`GARAGE.md`), the report and the work order. The findings are tracked as issues #2–#10 (#12).
- `NavLink` component with its own story, used for the primary navigation in `SiteHeader` (#11).

### Fixed
- The header wordmark link's accessible name now matches its visible text (WCAG 2.5.3, Label in Name). The decorative "EE" mark is hidden from screen readers, and the unused `brand.homeLabel` content was removed (#13).
- `Button` resets `border`, `font` and `cursor`, so a native `<button>` matches the link version; the contact-form override was removed (#11).
- Storybook serves `public/` through `staticDirs`, so the portrait loads in stories (#11).

### Changed
- "Claude Design" is now "Claude" in the technologies list (#12).
- `master` is protected by the "Protect master" ruleset. Changes need a pull request and a passing Netlify deploy preview, and force-pushes and deletion are blocked. This is a repository setting from issue #10, not a pull request.

## 2026-12-10

### Added
- `Button` and `TextLink` Vue components, with their BEM styles in their SFCs and their own stories (#1).
- `size()` spacing helper extracted to `assets/css/_functions.scss` so component styles can use it (#1).

### Changed
- Pages and stories use `Button` and `TextLink` in place of raw `.button` and `.text-link` markup, and AGENTS.md documents the component conventions (#1).

## Before 2026-12-10

Earlier history (the Storybook setup, the BEM refactor, editable Markdown content and Style Dictionary tokens) is in the git log.

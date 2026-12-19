# GARAGE.md — eddieebeling.com design system
_Checked in: 2026-12-11 · Re-confirmed: 2026-12-12 and 2026-12-19 (re-inspections) · Re-confirm at next inspection_

## Vehicle
- System: the in-repo design system behind Eddie Ebeling's portfolio (eddieebeling.com). It has no separate name.
- Team: one person (Eddie), working on it alongside everything else · Consumers: 1 (the portfolio site itself, plus the Storybook at `/storybook/`)
- Age: the repo dates from 2021-10-06. The current system started in Aug–Dec 2026: BEM refactor (2026-08-13), editable content (2026-08-15), Storybook (2026-12-08), Button/TextLink (2026-12-10, PR #1), the first work-order push (2026-12-11/12, PRs #12–#22) and the second (2026-12-13/19, PRs #23–#42: autodocs and usage descriptions, naming rules, `size()` for layout values, the agent test and its rules, `SectionHeading` and `ListRow`, and no more internal files in the published output).
- Reason for service: re-inspection after the second work-order push, which closed every item but one (#26).

## Assets
- Design library: none. Re-confirmed by Eddie on 2026-12-19: code and Storybook are the source of truth.
- Code library: Nuxt 3 / Vue 3 SFCs in `components/`. There are 16 components: UI pieces (`Button`, `TextLink`, `NavLink`, `SectionLabel`, `SectionHeading`, `Eyebrow`, `FormField`, `ThemeToggle`, `TechnologyGrid`, `ListRow`, `ExperienceItem`) and page sections (`SiteHeader`, `HeroSection`, `Capabilities`, `ContactSection`, `SiteFooter`). Each owns its styles. `assets/css/main.scss` keeps base styles, the site-header layout, and the overrides for the About, Technologies and Experience sections, which still live in `pages/index.vue`. Tokens go from `tokens/{base,dark,light}.json` through Style Dictionary (`build.js`) to generated `assets/css/_tokens-*.scss`. `space()` (fails the build off-scale) and `size()` live in `_functions.scss`. Pinia stores: `siteContent` and `theme`. Nothing is published to npm.
- Docs: Storybook 10 with `@storybook/addon-docs` and autodocs on every component. There are 19 story files with 44 stories, 12 of them with `play` tests. Every component story opens with a usage description (purpose, use it, use something else, accessibility). Stories take real copy from `content/portfolio.md` through `.storybook/portfolio.js`. Built to `dist/storybook` and published at `/storybook/` (with `index.json`). README, AGENTS.md and `CHANGELOG.md` at the root.
- Process: public GitHub repo `eddieebeling/eddieebeling`. The "Protect master" ruleset requires a PR, the "Build and test" CI check and the Netlify deploy preview. There's a PR template with a checklist (since #40), and a dated CHANGELOG with a rule for when entries move. Issues are labeled (`inspection`, `fix-now`, `scheduled`, `accessibility`, `enhancement`). No CONTRIBUTING guide, release or tag. Netlify builds with `npm run generate` on a free plan; `scripts/netlify-ignore.sh` skips docs-only production builds.
- AI surface: `AGENTS.md`, a detailed rules file (architecture, naming rules, BEM, tokens, `space()`/`size()`, section and row components, validation, CI, story copy). Storybook autodocs with usage descriptions and generated props tables; `/storybook/index.json` is public. No llms.txt, MCP server or Code Connect.

## Evidence access map
| Asset | Access | Verified how |
|---|---|---|
| Design library | none ("still no library", Eddie, 2026-12-19) | No Figma or design-tool tools in this session. No Code Connect files in the repo. |
| Code library | live | Read all interactive components, `main.scss`, `_functions.scss`, all three token files; swept every component's props, CSS for physical properties, hex and `px` |
| Docs | live | Read README, AGENTS.md, CHANGELOG and the story files; rendered the new Docs pages with Playwright; CI runs every story |
| Process | live | `gh` API: PRs #14–#42, issues, labels, ruleset, CI checks |
| Live site | live | axe-core and target sizes on www.eddieebeling.com (`/`, `/thank-you/`, `/heirtag/privacy/`) in both themes at 375 and 1280px, 2026-12-19 |

## Known symptoms
- The Netlify credit pause of 2026-12-12 is over; production deploys ran on 2026-12-19.
- Navigating to a Heirtag page inside the site (Vue router, no full page load) shows "Page not found". Found while testing #41; not filed yet.

## Probable greens
- None claimed by Eddie. Candidates the evidence supports: token contrast, accessibility checks in CI, the token and copy pipelines, governance.

## Intentional deviations
- No npm package or versioned distribution: the system has exactly one consumer.
- No design library: code and Storybook are canonical. (Still not written down in AGENTS.md.)

## Scope & frame
- Stations this pass: all 10 · Scoring frame: solo maintainer, one consumer
- Out of scope: the `old/` directory and untracked scratch directories (`.next`, `.vinext`, `.wrangler`, `worker/`, `db/`, `drizzle/`, `examples/`)

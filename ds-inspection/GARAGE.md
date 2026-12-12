# GARAGE.md — eddieebeling.com design system
_Checked in: 2026-12-11 · Re-confirmed: 2026-12-12 (re-inspection) · Re-confirm at next inspection_

## Vehicle
- System: the in-repo design system behind Eddie Ebeling's portfolio (eddieebeling.com). It has no separate name.
- Team: one person (Eddie), working on it alongside everything else · Consumers: 1 (the portfolio site itself, plus the Storybook at `/storybook/`)
- Age: the repo dates from 2021-10-06. The current system started in Aug–Dec 2026: BEM refactor (2026-08-13), editable content (2026-08-15), Storybook (2026-12-08), Button/TextLink (2026-12-10, PR #1), NavLink (2026-12-11), and the work-order push of 2026-12-11/12 (PRs #12–#22: CI, accessibility fixes, logical properties, token tiers and spacing scale, theme store, and nine extracted components).
- Reason for service: re-inspection the day after the first one, to measure the work-order push.

## Assets
- Design library: none. Re-confirmed 2026-12-12: code and Storybook are the source of truth.
- Code library: Nuxt 3 / Vue 3 SFCs in `components/`. There are 14 components: UI pieces (`Button`, `TextLink`, `NavLink`, `SectionLabel`, `Eyebrow`, `FormField`, `ThemeToggle`, `TechnologyGrid`, `ExperienceItem`) and page sections (`SiteHeader`, `HeroSection`, `Capabilities`, `ContactSection`, `SiteFooter`). Each owns its styles; `assets/css/main.scss` keeps base styles, the site-header layout and the About, Technologies and Experience sections. Tokens go from `tokens/{base,dark,light}.json` through Style Dictionary (`build.js`) to generated `assets/css/_tokens-*.scss`. `space()` (fails the build off-scale) and `size()` live in `_functions.scss`. Pinia stores: `siteContent` and `theme`. Nothing is published to npm.
- Docs: Storybook 10 (`@nuxtjs/storybook`), with 17 story files and 33 stories next to the components, a Light/Dark toolbar, and the a11y addon. Stories take real copy from `content/portfolio.md` through `.storybook/portfolio.js`. Built to `dist/storybook` and published at `/storybook/`. README and `CHANGELOG.md` at the root.
- Process: public GitHub repo `eddieebeling/eddieebeling`. The "Protect master" ruleset requires a PR, the "Build and test" CI check and the Netlify deploy preview, and blocks force-pushes and deletion. Issues are labeled (`inspection`, `fix-now`, `scheduled`, `accessibility`). `CHANGELOG.md` exists. No CONTRIBUTING guide, PR template, release or tag. Netlify builds with `npm run generate` on a free plan (300 credits a month, renewing on the 20th).
- AI surface: `AGENTS.md`, a detailed rules file (architecture, BEM, tokens, `space()`/`size()`, validation, CI, story copy helper). No llms.txt, MCP server, Code Connect, Storybook autodocs or component descriptions.

## Evidence access map
| Asset | Access | Verified how |
|---|---|---|
| Design library | none ("no library", re-confirmed by Eddie on 2026-12-12) | No Figma or design-tool tools in this session. No Code Connect files in the repo. |
| Code library | live | Read all 14 components, `main.scss`, `_functions.scss`, all three token files, both stores, both pages |
| Docs | live | Read all 17 story files, README, AGENTS.md and CHANGELOG. Built Storybook rendered with Playwright earlier on 2026-12-12; the CI run executes every story. |
| Process | live | `gh` API: PRs, issues, labels, ruleset rules, CI runs and job steps |
| Live site | live | Playwright screenshots and computed styles against www.eddieebeling.com on 2026-12-12 |

## Known symptoms
- Netlify credits ran out on 2026-12-12; production deploys are paused until 2026-12-20 (reported by Eddie). Not a design system defect, but it limits how often changes can ship.

## Probable greens
- None claimed by Eddie. Candidates the evidence supports: token contrast (all pass in both themes) and CI enforcement.

## Intentional deviations
- No npm package or versioned distribution: the system has exactly one consumer.
- No design library: code is canonical. (Not yet written down in AGENTS.md.)

## Scope & frame
- Stations this pass: all 10 · Scoring frame: solo maintainer, one consumer
- Out of scope: the `old/` directory and untracked scratch directories (`.next`, `.vinext`, `.wrangler`, `worker/`, `db/`, `drizzle/`, `examples/`)

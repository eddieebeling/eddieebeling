# GARAGE.md — eddieebeling.com design system
_Checked in: 2026-12-11 · Re-confirm at next inspection_

## Vehicle
- System: the in-repo design system behind Eddie Ebeling's portfolio (eddieebeling.com). It has no separate name.
- Team: one person (Eddie), working on it alongside everything else · Consumers: 1 (the portfolio site itself, plus the Storybook at `/storybook/`)
- Age: the repo dates from 2021-10-06. The current system started in Aug–Dec 2026: BEM refactor (2026-08-13), editable content (2026-08-15), Storybook (2026-12-08), Button/TextLink components (2026-12-10, PR #1) and NavLink (2026-12-11).
- Reason for service: routine first inspection while the component layer is being built out (current branch `navlink-component`).

## Assets
- Design library: none confirmed. These are the defaults Eddie accepted: code and Storybook are the source of truth. "Figma" appears in the site's technology list, but no library was named.
- Code library: Nuxt 3 / Vue 3 SFCs in `components/`. There are 4 components (`Button`, `TextLink`, `NavLink`, `SiteHeader`). Global and section styles are in `assets/css/main.scss` (BEM). Tokens go from `tokens/{dark,light}.json` through Style Dictionary (`build.js`) to `assets/css/_tokens-*.scss`, which are generated and committed. Spacing uses the `size()` helper in `_functions.scss`. Nothing is published to npm; the site is the only consumer.
- Docs: Storybook 10 (`@nuxtjs/storybook`), with 13 `*.stories.js` files next to the components. It has a Light/Dark theme toolbar and is built to `dist/storybook`. The README has a Storybook section and a Theme tokens section.
- Process: public GitHub repo `eddieebeling/eddieebeling`, using branches and PRs (PR #1 merged, with Netlify deploy-preview checks and a Copilot review). `master` is unprotected. Issues are enabled but unused. There's no CHANGELOG, CONTRIBUTING guide, PR template, release or git tag. Netlify builds with `npm run generate`.
- AI surface: `AGENTS.md`, a detailed rules file covering architecture, BEM, token naming, `size()` and validation steps. There's also `.openai/hosting.json`. No llms.txt, MCP server, Code Connect or component metadata.

## Evidence access map
| Asset | Access | Verified how |
|---|---|---|
| Design library | none (treated as "no library") | No Figma or design-tool tools are available in this session. `DesignSync` exists, but it serves claude.ai/design projects, not Figma, so it was not used. No Code Connect files (`*.figma.*`) in the repo. |
| Code library | live | Read all 4 components, `main.scss`, both token files, `build.js` and `pages/index.vue` |
| Docs | live (source) | Read the Storybook config and 6 of the 13 story files. The built Storybook was not opened in a browser. |
| Process | live | `git log`, plus the GitHub API after `gh auth login --web` on 2026-12-11: PRs, checks, reviews, issues, branch protection, rulesets and releases all readable. |

## Known symptoms
- None reported up front. Eddie said "go" with the defaults and no stated concerns.

## Probable greens
- None claimed. Candidates the evidence supports: theme-token contrast for text and the AGENTS.md conventions.

## Intentional deviations
- No npm package or versioned distribution: the system has exactly one consumer (the default Eddie accepted).
- No design library: code is canonical (the default Eddie accepted).

## Scope & frame
- Stations this pass: all 10 · Scoring frame: solo maintainer, one consumer
- Out of scope: the `old/` directory and untracked scratch directories (`.next`, `.vinext`, `.wrangler`, `worker/`, `db/`, `drizzle/`, `examples/`)
- Uncommitted work in `components/TechnologyGrid.stories.js` and `content/portfolio.md` was inspected as-is and left untouched.

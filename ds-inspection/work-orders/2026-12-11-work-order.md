# Work Order — eddieebeling.com design system

_From inspection: `reports/2026-12-11-inspection.md` · Written: 2026-12-11_

Reds get fixed now, yellows get scheduled, greens get left alone (and celebrated). Every item cites its station and evidence, so there are no gut-feeling work items. Eddie owns prioritization; this is the technician's recommendation.

## 🔴 Fix now (reds)

### 1. Add CI that runs the build, Storybook tests and axe on every PR ([#2](https://github.com/eddieebeling/eddieebeling/issues/2))
- **Station:** 5, Testing & validation · **Evidence:** [verified] `tests/` is empty, there's no `.github/` and no test script. The only pre-merge signal is the Netlify deploy preview, and `master` has no branch protection, so even that is optional.
- **Why it's first:** items 2–6 below are changes to tokens and CSS. Without a safety net, each one is a gamble, and the a11y fixes in Station 3 can quietly regress. It also turns AGENTS.md's manual validation checklist into something enforced.
- **First move:** create `.github/workflows/ci.yml` on `pull_request` with Node 22. Have it run `npm ci`, then `git diff --check`, then `npm run generate` (which already builds Storybook into `dist/storybook`), then `@storybook/test-runner` against the static build with `axe-playwright` injected in `postVisit`.
- **AI assist:** an agent can write the workflow, the test-runner config and the first interaction tests: `Button` disabled is not clickable; the theme toggle flips `aria-pressed` and `data-theme`. A human decides which axe rules, if any, are acceptable to disable.
- **Done when:** a PR shows a required green check, and a deliberately broken story (for example a removed `alt`) turns it red.
- **Effort:** M

## 🟡 Schedule (yellows)

### 2. Fix the form-field border contrast ([#3](https://github.com/eddieebeling/eddieebeling/issues/3))
- **Station:** 3 · **Evidence:** [verified] `border.control` is 2.12:1 (dark) and 1.92:1 (light) against `surface.raised`, which fails WCAG 1.4.11. It's the only boundary on the contact form's inputs.
- **First move:** raise the alpha on `border.control` in both `tokens/dark.json` and `tokens/light.json` (or move it to a solid color), then run `npm run tokens`. Check the result against ≥3:1 using the same calculation as the report. While you're in there, thicken the `:focus` border to 2px.
- **Done when:** both themes compute to ≥3:1 and the FormControls story still looks intentional.
- **Effort:** S · **Suggested timing:** this week (it rides on item 1)

### 3. Fix the capabilities strip, the roleless aria-labels and the landmarks ([#4](https://github.com/eddieebeling/eddieebeling/issues/4))
- **Station:** 3 · **Evidence:** [verified] infinite marquee with no pause control (WCAG 2.2.2); duplicated list not `aria-hidden`; `aria-label` on 3 elements with no role; `<footer>` inside `<main>`.
- **First move:**
  - Add a pause/play button to the strip, or pause it on hover and focus.
  - Wrap the duplicate half in `aria-hidden="true"`.
  - Give `.capabilities` and `.technologies__list` list roles (or real `<ul>`s), and give `.hero__visual` `role="img"` or drop its label.
  - Move the footer out of `<main>` and wrap `SiteHeader` in `<header>`.
- **Done when:** axe from item 1 passes on the Hero, Technology Grid and Footer stories, and a VoiceOver pass reads each capability once.
- **Effort:** S · **Suggested timing:** this sprint

### 4. Give Button a disabled state and add `:focus-visible` to all interactive components ([#5](https://github.com/eddieebeling/eddieebeling/issues/5))
- **Station:** 1, 3 · **Evidence:** [verified] `Button.vue` has no `:disabled` or `[aria-disabled]` styles. `Button`, `TextLink` and `NavLink` style hover but not focus.
- **First move:** in `Button.vue`, add `&:disabled, &[aria-disabled="true"] { opacity / cursor: not-allowed; transform: none; }`. Add a shared `:focus-visible` outline (offset, in the action token) to all three components. Mirror the hover color onto focus.
- **Done when:** the Disabled story looks visibly different, and tabbing through any story shows a consistent focus ring.
- **Effort:** S · **Suggested timing:** this sprint

### 5. Make each pattern story render the same component as the page ([#6](https://github.com/eddieebeling/eddieebeling/issues/6))
- **Station:** 6, 1 · **Evidence:** [verified] 5 stories hard-code markup and copy that duplicate `pages/index.vue` and `content/portfolio.md`. The current uncommitted diff needed the same edit in two places.
- **First move:** extract `ExperienceItem.vue` (`career__row`) first, since it's small and repeated. Use it in `index.vue` and in its story. Then do `TechnologyGrid`, `FormField` (label, control and error, which also gives you a real invalid state), `SectionLabel`/`Eyebrow`, `ThemeToggle` and `SiteFooter`. Follow the `SiteHeader.stories.js` pattern (real component plus store) wherever a story needs real copy.
- **AI assist:** extraction is mechanical, so an agent can do one section per PR. A human checks both themes and mobile widths, as AGENTS.md requires.
- **Done when:** no `*.stories.js` file contains a BEM class string that also appears in `pages/index.vue`.
- **Effort:** M (spread over several PRs) · **Suggested timing:** this quarter

### 6. Tidy the token tiers and fill the gaps ([#7](https://github.com/eddieebeling/eddieebeling/issues/7))
- **Station:** 1, 4 · **Evidence:** [verified] the tokens are flat with no primitives. `font`/`font-size` are duplicated across both theme files. `contrast*` is an ambiguous name. Component-named tokens (`text.footer`, `contact.ring`) sit in the semantic tier. Line-height (10 values), letter-spacing (12), motion, and the `800px` breakpoint (×9) are untokenized. There are 62 distinct `size()` values.
- **First move:**
  - Rename `contrast*` to `action*` (single consumer, so find-and-replace).
  - Move the theme-invariant `font`/`font-size` into a shared `tokens/base.json` that both themes include in `build.js`.
  - Add `line-height`, `letter-spacing` and `duration` tokens, and an `$bp-mobile` SCSS variable.
  - Choose a spacing scale (for example `size(1, 2, 3, 4, 6, 8, 12, 16, 20)`) and snap values to it the next time each section is touched. Don't do a big-bang pass.
- **Done when:** both theme files contain only values that differ by theme, and the number of distinct `size()` values is under 20.
- **Effort:** M · **Suggested timing:** this quarter, *after* item 1 has visual snapshots in place

### 7. Fluid layout and logical properties ([#8](https://github.com/eddieebeling/eddieebeling/issues/8))
- **Station:** 2 · **Evidence:** [verified] fixed `height: 96px`, `min-height: 700px`/`610px`, `125px 1fr 230px` grid columns; `left`/`right`/`margin-left`/`padding-left` throughout.
- **First move:** in one mechanical PR, switch physical properties to logical ones (`margin-inline-start`, `inset-inline-*`, `padding-inline-start`, `text-align: end`). Swap fixed heights for `min-height` and the px grid columns for `minmax()`/`max-content`.
- **Done when:** a grep of `main.scss` and the components finds no `margin-left`, `padding-left` or `left:`; the layout holds at 200% zoom.
- **Effort:** S · **Suggested timing:** this quarter

### 8. Add a component usage layer for agents and fix the stale AGENTS.md line ([#9](https://github.com/eddieebeling/eddieebeling/issues/9))
- **Station:** 9, 10 · **Evidence:** [verified] AGENTS.md says Pinia holds theme state, but `SiteHeader.vue` uses a local `ref` plus `localStorage`. There's no per-component when-to-use guidance, no autodocs, and no live agent test has been run.
- **First move:**
  - Correct the Pinia line (or move theme into a Pinia store so the line becomes true).
  - Turn on `tags: ['autodocs']` and add `parameters.docs.description.component` to each component story, covering purpose, when to use, when not to use (`Button` vs `TextLink`), and the a11y contract.
  - Then run the live test: have an agent build a "Projects" section with system parts only, and log every miss.
- **Done when:** the live test produces a section with no invented classes, hardcoded values or bypassed components (or every miss has become an AGENTS.md rule).
- **Effort:** S–M · **Suggested timing:** before next inspection

### 9. Protect `master` and add a changelog ([#10](https://github.com/eddieebeling/eddieebeling/issues/10))
- **Station:** 7 · **Evidence:** [verified] the branch protection API returns 404 "Branch not protected" and there are no rulesets; there's no CHANGELOG, tag or release, `0.1.0` is unchanged, and some commit messages are vague ("Update main.scss"). `navlink-component` is pushed with no PR.
- **First move:**
  - Today, in Settings → Rules, add a ruleset on `master`: require a pull request, and require the Netlify deploy-preview check. Add item 1's CI check when it exists.
  - Open the NavLink PR through that path.
  - Add `CHANGELOG.md` with one line per merged PR, backfilled from PR #1.
- **Done when:** every merged PR since today has a changelog line, and master can't take a push without passing CI.
- **Effort:** S · **Suggested timing:** branch protection today (5 minutes); changelog alongside item 1

## 🔧 Access upgrades (sharper next inspection)

- ~~Sign in to `gh`~~ Done on 2026-12-11; Station 7 now uses live GitHub evidence.
- **Let the next run open the built Storybook in a browser** (Claude in Chrome or the built-in browser) so Station 3 gets a real keyboard tab-through and Station 2 can judge the docs UI.
- **If a Figma file for the site exists**, connect the Figma MCP. Otherwise, confirm "code is canonical" as a documented decision in AGENTS.md.

## 🟢 Keeping the greens green

No station scored green this pass, but two findings inside yellow stations deserve protecting:

- **Text contrast passes in both themes.** Add a small script (like the one used for this report) to CI that fails if any `text.*` or `accent` token drops below 4.5:1 on any `surface.*` token.
- **The token pipeline has one source, and the ThemeTokens story reads the JSON.** Keep it that way; never hand-edit `_tokens-*.scss` (AGENTS.md already says so).

## Cadence

- Re-inspect (deep, all stations): 2027-03-11
- Everyday checks to wire into CI now: build plus `git diff --check` (5); axe on every story (3); token contrast script (3); visual snapshots of pattern stories (5/6)
- Owner of this work order: Eddie Ebeling · Review: at the start of each new component branch, choose the next item from this list

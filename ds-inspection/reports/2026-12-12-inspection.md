# Multi-Point Inspection Report — eddieebeling.com design system

_Inspected: 2026-12-12 · Technician: Claude Code (Opus 5.5) · Previous inspection: 2026-12-11 (50/100)_
_Vehicle profile: `ds-inspection/GARAGE.md` (checked in 2026-12-11, re-confirmed 2026-12-12)_

## The short version

A day of focused work moved this system a long way. The red light is off: every PR now has to pass a CI run that builds the site, runs 8 interaction tests and checks every one of the 33 stories with axe, and `master` can't take a change without it. Every text token passes contrast in both themes, the layout uses logical properties throughout, and the page is now built from 14 real components whose stories render the same code with the same copy. What's left is mostly **keeping paper in step with reality**: the CHANGELOG skips 7 of the last 10 merged PRs, the README still describes the old token files and structure, and about 52 raw `px` values ignore the `size()` rule AGENTS.md sets. The AI-facing layer hasn't moved: no component descriptions, no autodocs, and the agent test has never been run. **The single next move:** finish issue #9 (autodocs with a usage description per component, then the agent test), since that's now the lowest-scoring area and the components it documents finally exist.

**Overall: 63/100** (up from 50). Treat it as a conversation starter, not a grade. Fix the reds, schedule the yellows, re-run on a cadence.

## Inspection sheet

|  # | Station                         | Quality      | Light |      Score |
|---:|:--------------------------------|:-------------|:-----:|-----------:|
|  1 | Coverage & gaps                 | Complete     |  🟡   |       7/10 |
|  2 | Best practices                  | Sound        |  🟡   |       7/10 |
|  3 | Accessibility                   | Sound        |  🟡   |       7/10 |
|  4 | Shared language                 | Sound        |  🟡   |       7/10 |
|  5 | Testing & validation            | Sound        |  🟡   |       6/10 |
|  6 | Orchestration                   | Synchronized |  🟡   |       6/10 |
|  7 | Governance & version control    | Extensible   |  🟡   |       6/10 |
|  8 | Feedback & adoption             | Extensible   |  🟡   |       6/10 |
|  9 | Machine-readable docs & context | AI-Ready     |  🟡   |       6/10 |
| 10 | Agent access                    | AI-Ready     |  🟡   |       5/10 |
|    | **Overall**                     |              |       | **63/100** |

**Lights:** 🟢 0 green · 🟡 10 yellow · 🔴 0 red · 0 not inspected

**Key:** 🔴 Red (0–3): broken or missing; the light is ON · 🟡 Yellow (4–7): drift or gaps; schedule a fix · 🟢 Green (8–10): healthy, no action needed · **N/I**: not inspected (no evidence access; never guessed)

## Evidence basis

- Access used this pass:
  - **Code:** live. All 14 `.vue` components, `main.scss`, `_functions.scss`, `tokens/{base,dark,light}.json`, both stores, both pages.
  - **Docs:** live. All 17 story files, README, AGENTS.md, CHANGELOG. Stories were rendered from the built Storybook with Playwright earlier today, and CI runs every story.
  - **Process:** live through the `gh` API: 13 PRs, 9 issues and their labels, the "Protect master" ruleset rules, CI runs and job steps.
  - **Live site:** full-page screenshots and computed hover/focus styles from www.eddieebeling.com, taken today while verifying PRs #21/#22.
  - **Design library:** none (re-confirmed by Eddie).
- Contrast was computed with a script directly from `tokens/dark.json` and `tokens/light.json` (WCAG 2.x relative luminance, alpha borders blended over their surface).
- Findings tagged `[verified]`: 55 · `[reported]`: 1
- Neither the generation test (Station 9) nor the live agent test (Station 10) was run, so neither station can score above provisional.
- **Bias note:** the technician wrote much of the code inspected here (PRs #20–#22) earlier in the same session. Findings below include faults in that work, but a second reviewer would be a sensible check.

## Station records

### Station 1 — Coverage & gaps: YELLOW (7/10)
- Inventory: 0 in design · 14 Vue components in code · 14 with at least one story (whole repo swept; 17 story files, 33 stories)
- Evidence level: design none · code live · docs live
- Findings:
  - [verified] **The page is built from components now.** All 14 components are used: `Button` in 3 places, `Eyebrow` in 3, `SectionLabel` in 2, `TextLink` in 2, `SiteHeader` on both pages, and the rest once each. `pages/index.vue` keeps only the About, Technologies heading and Experience heading as page markup.
  - [verified] **Tokens now cover color, font family, font size, line height (7 steps), letter spacing (7), duration (1) and spacing (12 steps)** in `tokens/base.json`, with theme-only values in `dark.json`/`light.json`.
  - [verified] **Still no primitive tier.** Theme files are one flat semantic layer of raw hex/rgba values (for example `accent-emphasis: #c291ff`), so there's no palette to remap. Radius, shadow offsets (`22px 30px 0`, `0 0 14px`), the breakpoint (an SCSS variable, not a token) and layout widths (`1180px`, `96px`) are not tokens.
  - [verified] **States exist now:** `Button` has a disabled state (tested), every interactive component shares the `focus-ring` mixin, and `FormField` has an `error` state with a real style. The live contact form doesn't use `error` yet; it relies on native browser validation.
  - [verified] **One missing piece shows up as a duplicate:** the social links in `ContactSection.vue` hand-build external-link markup (arrow icon + hidden "opens in new tab" text) that `TextLink` with `external` already provides, because no link variant matches their look.
  - [verified] For a one-person portfolio, the staple list (modal, tabs, table, toast…) mostly doesn't apply; nothing the site needs is missing.
- Not inspected: design-side inventory (no library).
- Deviations noted: no npm distribution (single consumer); no design library.
- First move: give `TextLink` (or a small `SocialLinks` component) the variant the contact links need, then delete the hand-built copy.

### Station 2 — Best practices: YELLOW (7/10)
- Sampled: all 14 components, `main.scss`, `_functions.scss`; stories for Button, FormField, Typography, ThemeTokens
- Evidence level: code live · docs live
- Findings:
  - [verified] **Semantic markup throughout** (org + industry): `<button>`/`<a>` chosen by `href` in `Button`, `<label for>` linked to controls in `FormField`, `<ul>` for the technology grid, `<article>` per role, `<section>`/`<header>`/`<footer>` landmarks.
  - [verified] **Logical properties everywhere** (industry): zero `left`/`right`/`margin-left`/`padding-right`/`text-align: left` in `main.scss` or any component.
  - [verified] **The `size()` rule is widely ignored** (org): AGENTS.md says to use `size()` for max-widths and fixed sizes, but about 52 raw `px` values remain across 7 files: `HeroSection.vue` 11, `ContactSection.vue` 9, `FormField.vue` 9, `main.scss` 9, `Capabilities.vue` 8, `ExperienceItem.vue` 3, `Eyebrow.vue` 3. Most are decorative geometry (orbit and ring sizes), but some are layout: hero `min-height: 700px`, contact `min-height: 610px`, experience columns `125px`/`230px`/`82px`, `.shell` `1180px`/`96px`.
  - [verified] **The hero orbit decorations overflow the page at desktop widths:** the page is 1304px wide in a 1280px window and 1052px in 1024px, so it scrolls sideways (measured on the live site; `hero__orbit--two` reaches 1304px).
  - [verified] **Component APIs are right-sized** (format): no component has more than 5 props; `FormField` forwards native attributes with `inheritAttrs: false` rather than re-declaring them.
  - [verified] **Docs craft is thin** (format): there are no written docs pages, only stories, and none carries a description. The Typography story styles its own examples inline with values that aren't on the token scale (`line-height: 1.85` and `1.55`, `letter-spacing: -.03em` written literally), so it documents typography the system doesn't actually have.
- Not inspected: the Storybook docs UI in a browser beyond rendering stories.
- Deviations noted: none.
- First move: replace the layout `px` values with `size()` (or tokens) and fix the orbit overflow, in one PR.

### Station 3 — Accessibility: YELLOW (7/10)
- Sampled: `Button`, `TextLink`, `NavLink`, `ThemeToggle`, `FormField`, `Capabilities`, `ContactSection`; both themes · Design side: not reachable (no library)
- Evidence level: code live · tokens live · CI live
- Findings:
  - [verified] **Every text token passes 4.5:1 in both themes on every surface** (WCAG 1.4.3), computed from the token files. Lowest: light `text-placeholder` on `surface-strip` at 4.59, and dark `accent` on `surface-raised` at 4.76.
  - [verified] **Form-control borders pass 3:1** (WCAG 1.4.11): dark 4.13 on both surfaces, light 3.91 on page and 3.77 on raised. The light button surface against the page is 5.75:1.
  - [verified] **axe runs on all 33 stories in required CI** with zero rule exceptions (`.storybook/test-runner.js`; no story sets `a11y.config.rules`).
  - [verified] **Focus is consistent and tested:** one `focus-ring` mixin (2px `action` outline, 17.5:1 dark, 7.3:1 light), and the Button `FocusRing` story tabs through four control types and asserts identical rings.
  - [verified] **The capabilities strip has a pause control** (WCAG 2.2.2) with a play/pause test.
  - [verified] **`ThemeToggle` changes its label when its state changes** while also using `aria-pressed`. It's announced as "Switch to dark mode, toggle button, pressed", which contradicts itself. The ARIA practice for toggle buttons is a fixed label (for example "Light theme") with `aria-pressed` carrying the state.
  - [verified] **Keyboard coverage is thin:** only the `FocusRing` story uses the keyboard (`userEvent.tab`). The theme toggle, pause button and form are only tested by mouse click.
  - [verified] **No per-component accessibility notes** (no story descriptions or docs pages), and no screen-reader test plan in the repo.
- Not inspected: a real screen-reader pass; 200% zoom.
- Deviations noted: none.
- First move: give `ThemeToggle` a fixed label with `aria-pressed` carrying the state, and add keyboard (Enter/Space) assertions to its story and the capabilities pause story.

### Station 4 — Shared language: YELLOW (7/10)
- Swept: every component's props, every token name, every CSS block name, every story title
- Evidence level: code live · docs live
- Findings:
  - [verified] **Tokens are named by role, not value** (`text-secondary`, `surface-raised`, `action-foreground`, `border-control`), with one scheme across all three files.
  - [verified] **Component and CSS block names match for 12 of 14 components** (`ExperienceItem` → `experience-item`, `FormField` → `form-field`, …). The exceptions: `HeroSection` uses the `hero` block and `ContactSection` uses `contact` plus `contact-form`.
  - [verified] **The same prop name means two things:** `label` is the visible label in `FormField` but the `aria-label` in `TechnologyGrid`.
  - [verified] **Story titles don't follow one pattern:** component stories are mostly named for the component ("Form Field", "Section Label", "Theme Toggle"), but three are plural ("Buttons", "Text Links", "Nav Links"), and "Site Header" sits at the top level while every other story is under "Design System/" or "Patterns/".
  - [verified] **Base tokens carry the theme prefix:** spacing, type and duration values that never change by theme are still named `--ee-theme-space-*`, `--ee-theme-font-*`.
  - [verified] **One guardrail exists:** `space()` fails the build on any step not on the scale. There's no naming lint for components, props or story titles.
- Not inspected: design-side names (no library).
- Deviations noted: none.
- First move: write the naming rules into AGENTS.md (component name = CSS block, singular story titles, one meaning per prop name), then rename the two section blocks, `TechnologyGrid`'s `label` (to `ariaLabel`) and the story titles in one pass.

### Station 5 — Testing & validation: YELLOW (6/10)
- Inspected: `.github/workflows/ci.yml`, the "Protect master" ruleset, `.storybook/test-runner.js`, all 8 `play` functions, CI job steps for the last run
- Evidence level: process live · code live
- Findings:
  - [verified] **CI is real and enforced:** every PR runs `npm ci`, `git diff --check`, `npm run generate` (site and Storybook), then the Storybook interaction and axe tests; "Build and test" and the Netlify deploy preview are required status checks on `master`.
  - [verified] **The tests assert behavior, not just rendering:** disabled Button can't be clicked and looks disabled; the focus ring matches across controls; the theme toggle sets `aria-pressed`, `data-theme` and `localStorage`; the capabilities strip pauses and resumes; `FormField` exposes `aria-invalid` and its error as the accessible description; `TextLink` announces "opens in new tab".
  - [verified] **Coverage is 8 interaction tests across 33 stories;** the other 25 stories only get axe.
  - [verified] **No visual regression.** Nothing in CI compares screenshots. Today's PRs were checked by hand-run pixel comparisons against the live site; that worked, but it isn't wired in, so the next token change is unprotected again.
  - [verified] **No token-contrast check in CI.** The previous work order proposed one; it wasn't added.
  - [verified] **No evals for AI-produced work,** although most of today's changes were AI-written.
- Not inspected: none.
- Deviations noted: none.
- First move: add visual snapshots of the pattern stories in both themes to CI (Playwright screenshots against committed baselines), since the token and spacing work is where regressions would come from.

### Station 6 — Orchestration: YELLOW (6/10)
- Diffed: story copy vs `content/portfolio.md`; stories vs components; README, AGENTS.md and CHANGELOG vs the code and PR history
- Token diff: not run — no design-side access
- Evidence level: code live · docs live · process live
- Findings:
  - [verified] **Stories and page can't drift on markup anymore:** no story contains a page-section BEM class (issue #6's own check), and every pattern story renders the page's component.
  - [verified] **Most story copy comes from the source:** 10 story files read `content/portfolio.md` through `.storybook/portfolio.js`. Three still carry their own copy: `SiteHeader.stories.js` and `Capabilities.stories.js` hard-code `storyContent`, and `TextLink.stories.js` sets one string by hand.
  - [verified] **One token source:** JSON → Style Dictionary → generated SCSS, and the ThemeTokens story reads the JSON directly.
  - [verified] **The README has drifted:** its token section lists only `dark.json`/`light.json` (no `base.json`), and its project structure still says `pages/index.vue` holds "Portfolio content and theme toggle" and `main.scss` holds "component styling", with no mention of `components/` or `stores/`.
  - [verified] **The Typography story disagrees with the tokens** (see Station 2): it shows line heights of 1.85 and 1.55, which aren't on the scale.
  - [verified] **Nothing notices drift automatically** beyond the build. README and CHANGELOG accuracy depend on memory.
- Not inspected: design ↔ code parity (no library).
- Deviations noted: no design library (code is canonical).
- First move: update the README's token and structure sections, and switch the last three stories to `.storybook/portfolio.js`.

### Station 7 — Governance & version control: YELLOW (6/10)
- Inspected: CHANGELOG.md, the ruleset, 13 PRs, 9 issues and their labels, CI history
- Evidence level: process live
- Findings:
  - [verified] **`master` is protected for real:** PR required, two required checks, force-pushes and deletion blocked. Every change since PR #12 came in through a PR.
  - [verified] **The issue tracker is healthy:** 9 issues, all labeled by inspection station and severity; 8 closed within about a day, and the open one (#9) has its first checkbox ticked.
  - [verified] **The CHANGELOG says one thing and does another:** its header promises "Each merged pull request gets one entry", but PRs #14, #15, #16, #17, #20, #21 and #22 have no entries, and the entries for #13, #18 and #19 cite issue numbers (#2, #7) instead. The previous work order's "Done when" for this item (every merged PR has a changelog line) isn't met.
  - [verified] **No CONTRIBUTING guide or PR template.** For a solo maintainer that's a small gap, but a PR template with a "CHANGELOG updated" checkbox is the cheapest fix for the finding above.
  - [verified] Ownership is clear: Eddie, sole maintainer.
- Not inspected: none.
- Deviations noted: no releases or version tags (single consumer, deployed from `master`).
- First move: backfill the CHANGELOG for PRs #13–#22 with PR numbers, and add a PR template with a changelog checkbox.

### Station 8 — Feedback & adoption: YELLOW (6/10)
- Measured: component usage across `pages/` and `components/` (grep), the inspection → issue → PR loop
- Evidence level: code live · process live
- Findings:
  - [verified] **Adoption is complete within the one consumer:** all 14 components are used, and no page re-implements one by hand.
  - [verified] **Two local workarounds remain:** the contact social links (see Station 1) and the footer links, which have their own `site-footer__link` styling instead of using `TextLink` or `NavLink`.
  - [verified] **The feedback loop demonstrably works:** the 2026-12-11 inspection became issues #2–#10, and 8 of them were closed by PRs #13–#22 within about a day.
  - [verified] **The inspection cadence isn't scheduled:** the previous work order set a re-inspection for 2027-03-11, but nothing (a calendar entry, a scheduled task, an issue) will trigger it.
  - [reported] Production deploys are paused until 2026-12-20 because the Netlify free-plan credits ran out, which limits how often system changes can reach the site.
- Not inspected: usage analytics (not meaningful for one consumer).
- Deviations noted: one consumer, so adoption tracking is a grep, not a dashboard.
- First move: create a GitHub issue (or scheduled task) for the next deep inspection, so the cadence doesn't depend on memory.

### Station 9 — Machine-readable docs & context: YELLOW (6/10)
- Inventoried: AGENTS.md, token JSON, CSS custom properties, `defineProps` with types and validators, `.storybook/portfolio.js` · Generation test: not run
- Evidence level: code live · docs live
- Findings:
  - [verified] **AGENTS.md is detailed and current:** it was updated today for the theme store, the story copy helper, and which styles live in `main.scss` versus components.
  - [verified] **Tokens are machine-consumable** as JSON (`tokens/*.json`) and as CSS custom properties.
  - [verified] **Props are typed but undescribed:** every component's `defineProps` declares types, defaults and validators, but nothing says what a component is for, when to use it, or when not to (for example `Button` vs `TextLink` for a link-styled action).
  - [verified] **No AI-facing layer beyond AGENTS.md:** no Storybook autodocs, no component descriptions, no llms.txt.
  - [verified] **AGENTS.md doesn't say code is canonical** or that there's no design library, so an agent can't learn that from the repo.
- Not inspected: the generation test (step 4). This station is capped at provisional until it runs.
- Deviations noted: none.
- First move: turn on autodocs and write a description per component (purpose, when to use, when not to, accessibility), then run the generation test from issue #9.

### Station 10 — Agent access: YELLOW (5/10)
- Surfaces mapped: AGENTS.md in the repo (read by Claude Code, Codex and similar tools); Storybook published at `/storybook/`; no MCP; no Code Connect · Live test: not run
- Evidence level: code live · process live
- Findings:
  - [verified] **Agents working in the repo get the rules automatically** through AGENTS.md, and today's work shows that path in use: the components and PRs followed its BEM, token and validation rules.
  - [verified] **Nothing is reachable from outside the repo:** no MCP server or other query surface for components or tokens, and the published Storybook has no machine-readable index.
  - [verified] **The repeatable workflows are real but personal:** the ds-inspection skill and the issue → PR loop are in use, but neither is written down in the repo.
- Not inspected: the live agent test (step 4). This station is capped at provisional until it runs.
- Deviations noted: Code Connect doesn't apply (no design library).
- First move: run issue #9's agent test, building a "Projects" section from AGENTS.md alone, and log every miss.

## What changed since last inspection

| # | Station | 2026-12-11 | 2026-12-12 | Change |
|--:|:--------|-----------:|-----------:|:-------|
|  1 | Coverage & gaps | 🟡 5 | 🟡 7 | +2: 4 → 14 components; tokens now cover type, spacing, motion; Button and form states exist |
|  2 | Best practices | 🟡 6 | 🟡 7 | +1: logical properties everywhere; raw `px` and the orbit overflow remain |
|  3 | Accessibility | 🟡 5 | 🟡 7 | +2: border contrast fixed, pause control, shared focus ring, axe in CI |
|  4 | Shared language | 🟡 6 | 🟡 7 | +1: `contrast*` renamed to `action*`; new small drift in story titles and block names |
|  5 | Testing & validation | 🔴 3 | 🟡 6 | **+3, red light off:** required CI with axe and interaction tests |
|  6 | Orchestration | 🟡 5 | 🟡 6 | +1: stories render real components and copy; README and CHANGELOG drifted |
|  7 | Governance | 🟡 4 | 🟡 6 | +2: ruleset and CHANGELOG added; CHANGELOG already behind |
|  8 | Feedback & adoption | 🟡 5 | 🟡 6 | +1: the inspection → issues → PRs loop worked |
|  9 | Machine-readable docs | 🟡 6 | 🟡 6 | No change: AGENTS.md kept current, nothing new for agents |
| 10 | Agent access | 🟡 5 | 🟡 5 | No change |
|    | **Overall** | **50** | **63** | **+13** |

- **Lights turned off:** Station 5 (no CI). Inside yellow stations: form-border contrast (#3), no pause control (#4), no disabled/focus states (#5), stories copying page markup (#6), physical properties (#8), flat token files with duplicated fonts (#7).
- **New lights:** the CHANGELOG no longer matches its own rule; README drift; `ThemeToggle`'s changing label; the orbit overflow at desktop widths; story-title and block-name drift.
- **Previous work order:** items 1–7 and 9 are closed as issues. Item 9's "Done when" (every merged PR has a changelog line) isn't actually met. Item 8 (#9) is open. Access upgrades: Storybook was rendered in a browser this time; "code is canonical" is still not written in AGENTS.md. Keep-green proposals (a token-contrast CI check, visual snapshots) weren't added.

## Related course lessons

- **CHANGELOG drift (Station 7):** [Station 7: Governance & Version Control](https://learn.bradfrost.com/lessons/76569362), AI and Design Systems. Covers missing changelogs and templates and how AI can read PRs and issues to keep governance honest. Paid course; enrollment required.
- **No visual regression (Station 5):** [Station 5: Testing & Validation](https://learn.bradfrost.com/lessons/76552059), AI and Design Systems. Walks through gaps like missing visual regression and evals for AI-produced code. Paid course; enrollment required.
- **No AI-facing component layer (Station 9):** [Station 9: Machine Readable Docs & Context](https://learn.bradfrost.com/lessons/76569496), AI and Design Systems. About giving agents an explicit context surface so they stop misusing components. Paid course; enrollment required.

## Next service

- Work order: `ds-inspection/work-orders/2026-12-12-work-order.md`
- Recommended cadence: deep inspection quarterly; everyday checks to wire into CI: visual snapshots (5/6), token contrast (3), changelog check on PRs (7)
- Re-inspect by: 2027-03-12, or right after issue #9 closes, to score Stations 9 and 10 with a real agent test

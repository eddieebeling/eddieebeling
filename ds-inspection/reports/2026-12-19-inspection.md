# Multi-Point Inspection Report — eddieebeling.com design system

_Inspected: 2026-12-19 · Technician: Claude Code (Claude Opus 5.5) · Previous inspection: 2026-12-12_
_Vehicle profile: `ds-inspection/GARAGE.md` (checked in 2026-12-11, re-confirmed 2026-12-19)_

## The short version

This system is in good shape for a one-person, one-site system, and it's now mostly green. Every component has a Docs page with a usage description and a props table. The rules a fresh agent needed are written down, and the agent test that found them has been turned into rules and two new components (`SectionHeading`, `ListRow`). The live site passes axe in both themes at phone and desktop widths, every text token passes contrast, and nothing internal is published any more. What's left is mostly **safety nets and habits rather than repairs**: there's still no visual regression test (#26), axe in CI only checks the dark theme, the next inspection isn't on a calendar, and a known bug (Heirtag pages break when opened from inside the site) isn't in the tracker. **The single next move:** do #26, since every change from here on is a layout or token change that only a screenshot will catch.

**Overall: 76/100** (up from 63). Treat it as a conversation starter, not a grade. Fix the reds, schedule the yellows, re-run on a cadence.

## Inspection sheet

|  # | Station                         | Quality      | Light |      Score |
|---:|:--------------------------------|:-------------|:-----:|-----------:|
|  1 | Coverage & gaps                 | Complete     |  🟢   |       8/10 |
|  2 | Best practices                  | Sound        |  🟢   |       8/10 |
|  3 | Accessibility                   | Sound        |  🟢   |       8/10 |
|  4 | Shared language                 | Sound        |  🟡   |       7/10 |
|  5 | Testing & validation            | Sound        |  🟡   |       7/10 |
|  6 | Orchestration                   | Synchronized |  🟢   |       8/10 |
|  7 | Governance & version control    | Extensible   |  🟢   |       8/10 |
|  8 | Feedback & adoption             | Extensible   |  🟡   |       7/10 |
|  9 | Machine-readable docs & context | AI-Ready     |  🟢   |      8/10† |
| 10 | Agent access                    | AI-Ready     |  🟡   |       7/10 |
|    | **Overall**                     |              |       | **76/100** |

**Lights:** 🟢 6 green · 🟡 4 yellow · 🔴 0 red · 0 not inspected

† Provisional green: the agent test ran before PRs #40 and #42 fixed what it found. Re-running it confirms the score.

**Key:** 🔴 Red (0–3): broken or missing; the light is ON · 🟡 Yellow (4–7): drift or gaps; schedule a fix · 🟢 Green (8–10): healthy, no action needed · **N/I**: not inspected (no evidence access; never guessed)

## Evidence basis

- Access used this pass: code library, docs, process and live site all live (repo files, `gh` API, Playwright with axe-core against www.eddieebeling.com). Design library: none, confirmed by Eddie. The agent test evidence comes from PR #40's write-up of the 2026-12-19 test.
- Findings tagged `[verified]`: 55 · `[reported]`: 2
- Evidence was gathered before the 2026-12-12 report was opened, so the scores weren't anchored on last week's.

## Station records

### Station 1 — Coverage & gaps: GREEN (8/10)
- Inventory: 0 in design (none, by design) · 16 in code · 16 documented, each with a story, a usage description and autodocs (sampled: everything)
- Evidence level: code live · docs live · design none (deviation)
- Findings:
  - [verified] Everything this site needs has a component: button, text link (three variants), nav link, form field (input, select, textarea, with error state), theme toggle, section label, eyebrow, section heading, list row, technology grid, and the five page sections. The agent test's two missing pieces now exist (`SectionHeading`, `ListRow`, PR #42).
  - [verified] Tokens cover color, type (families, sizes, line heights, letter spacing), spacing (12-step scale enforced by `space()`) and motion. There's no radius or elevation scale, but the site uses neither; shadows are the `visual.*` tokens.
  - [verified] There is no primitive color tier: `dark.json` and `light.json` hold literal hex at the semantic tier (for example `text.primary = #f3f0ff`). #31 offered a primitive palette as optional, and PR #35 left it out. For one consumer and two themes this is a reasonable call, not a light.
  - [verified] **Phones have no section navigation.** `.site-header__links` is `display: none` under 800px (`main.scss`) with nothing in its place, so on a phone the only way to reach Experience or Contact is scrolling. On a one-page site that's survivable, and it's the clearest product gap left.
  - [verified] About, Technologies and Experience still live in `pages/index.vue` with overrides in `main.scss`, as AGENTS.md says. They now use `SectionHeading` and `ExperienceItem`, so this is tidy-up, not a gap.
- Not inspected: industry benchmark through a knowledge MCP (none connected; benchmarked from the technician's own knowledge).
- Deviations noted: no design library; no npm distribution (one consumer).
- First move: decide what phones get for navigation (a menu, or an in-page link list) and build it from `NavLink`.

### Station 2 — Best practices: GREEN (8/10)
- Sampled: `Button`, `FormField`, `ThemeToggle`, `NavLink`, `SiteHeader`, `SectionHeading`, `ListRow`; `main.scss`; the Docs pages for Section Heading and List Row
- Evidence level: code and docs live
- Findings:
  - [verified] (industry) Zero physical properties: no `margin-left`/`right`, `left:`/`right:`, or `text-align: left` in any component or `main.scss`. Everything is logical.
  - [verified] (org) Zero hex or `rgb()` literals in components or `main.scss`; every color is a token. The `px` values left are 1px hairlines and decorative geometry (hero orbits, contact rings, dots, the select's arrow), which AGENTS.md allows.
  - [verified] (format) Props are small and validated where they're enums (`Button.type`, `TextLink.variant`, `FormField.as`, `SectionHeading.layout`/`align`, `SectionLabel.as`). `Button` renders `<a>` or `<button>` correctly and handles disabled links with `aria-disabled` and `tabindex="-1"`.
  - [verified] (format) Every component story opens with the same description shape (what it is, use it, use something else, accessibility), and autodocs adds a generated props table with slots.
  - [verified] (industry) `FormField` styles focus and the error state identically (`&__control:focus, &__control[aria-invalid="true"]` → same border and shadow). A field that's both invalid and focused looks the same as one that's only focused. The error text still shows, so this is drift, not a failure.
  - [verified] (org) `Button.variant` accepts only `"primary"`. A one-value enum is fine, but it's a prop with no choice.
- Not inspected: design-library craft (no library).
- Deviations noted: none new.
- First move: give `FormField`'s error state its own style (for example the error color on the line) so focus and error can be told apart.

### Station 3 — Accessibility: GREEN (8/10)
- Sampled: `Button`, `FormField`, `ThemeToggle`, `NavLink`, `SiteHeader`, `ContactSection`'s honeypot; all text and border tokens in both themes · Design side: not reachable (no library)
- Evidence level: code live · tokens computed · live site scanned
- Findings:
  - [verified] axe-core (WCAG 2.0–2.2 A/AA plus best practice) finds **no violations** on `/`, `/thank-you/` and `/heirtag/privacy/`, in both themes, at 375 and 1280px, on the live site.
  - [verified] Every text token passes 4.5:1 on every surface it's used on, in both themes (from `tokens/*.json`). The lowest real pair is light `text.placeholder` on `surface.raised` at 4.81:1. `border.control` (form field underline) is 4.13:1 dark and 3.91:1 light, above the 3:1 non-text minimum (WCAG 1.4.11).
  - [verified] `border.link`, the underline under default text links, is 2.93:1 (dark) and 2.20:1 (light) against the page. The underline isn't a component boundary, so 1.4.11 doesn't strictly apply, but it's the only cue that tells a link from text when the link inherits the text color. Worth a deliberate decision.
  - [verified] Keyboard behavior is tested in CI: `ThemeToggle` (Tab, Enter, Space, Shift+Tab), `Capabilities` (pause with Enter and Space), and one focus ring across every control (`Button` story). `ThemeToggle` uses a fixed group label with `aria-pressed` (#27).
  - [verified] Every component's usage description has an Accessibility paragraph (semantics, heading level, required `srContext`).
  - [verified] CI runs axe on all 44 stories, but only in the default dark theme: `.storybook/test-runner.js` never switches to light. Light passes today only because I checked it by hand.
  - [verified] Social links (18px tall), "Back to top" (16px) and the footer email link are under 24px tall at 375px. They pass WCAG 2.5.8 through the spacing and inline exceptions, and axe agrees, but they're small for thumbs.
  - [reported] No screen-reader test plan exists, and no one has run VoiceOver against the site recently. (Not stated this pass; carried from the 2026-12-11 intake.)
- Not inspected: design-side accessibility (no library); a manual screen-reader pass.
- Deviations noted: none.
- First move: run the axe test-runner pass in both themes (set the theme in `preVisit`, or add a light-theme run), so light contrast is guarded, not just checked.

### Station 4 — Shared language: YELLOW (7/10)
- Sampled: every component's props, every story title, every component's BEM block, all token names
- Evidence level: code and docs live
- Findings:
  - [verified] AGENTS.md documents the naming algorithm: block = file name in kebab case; story titles in title case under `Design System/` or `Patterns/`; one meaning per prop name (`label`, `ariaLabel`, `srContext`).
  - [verified] Every component with styles uses its file name as its block; all 19 story titles follow the rule.
  - [verified] Props agree across components: `variant` (Button, TextLink), `icon` (Button, TextLink), `label` for visible text (FormField, SectionHeading), `ariaLabel` (TechnologyGrid), `srContext` (TextLink).
  - [verified] `as` means two slightly different things: the wrapper element in `SectionLabel` (`div`/`p`/`span`) and the kind of control in `FormField` (`input`/`select`/`textarea`). Both are "which element", so it holds, but it's worth one sentence in the rules.
  - [verified] `ExperienceItem` maps `years`/`role`/`company` onto `ListRow`'s `meta`/`title`/`end`. This is deliberate and documented in both descriptions.
  - [verified] Tokens are named by role (`text.secondary`, `action-surface`, `border.control`), not by value, in one scheme across all three files.
  - [verified] Nothing enforces any of this. The block-name and story-title checks I ran by hand would take a short script; today, consistency depends on review and on agents reading AGENTS.md.
- Not inspected: design ↔ code names (no library).
- Deviations noted: `--ee-theme-` prefix on base tokens, a deliberate open decision recorded in AGENTS.md.
- First move: add a small CI check that each component's style block starts with its kebab-case file name and each story title matches the naming rule.

### Station 5 — Testing & validation: YELLOW (7/10)
- Sampled: `.github/workflows/ci.yml`, `.storybook/test-runner.js`, the `play` functions in Button, FormField, ThemeToggle, SiteHeader, Capabilities, TextLink and ListRow
- Evidence level: code and process live
- Findings:
  - [verified] CI runs on every PR and push to `master`: whitespace check, full `npm run generate`, then 44 Storybook tests. The ruleset requires it and the Netlify preview before merge.
  - [verified] The 12 `play` functions test behavior rather than "it renders": disabled buttons don't fire clicks, focus rings match across controls, the theme toggle sets `data-theme` and `localStorage`, error fields expose `aria-invalid` and an accessible description, `srContext` reaches the accessible name.
  - [verified] **No visual regression.** Nothing compares screenshots in CI (#26, open since 2026-12-12). PRs #35, #40, #41 and #42 each needed hand-run pixel comparisons to prove nothing moved.
  - [verified] No linter: no ESLint, Stylelint or Prettier config. `space()` failing the build off-scale is the only style rule a machine enforces.
  - [verified] The agent test was run once (PR #40) and its findings became rules, which is an eval in all but name. It isn't scripted or repeatable.
  - [verified] axe covers the dark theme only (see Station 3).
- Not inspected: design-side linting (no library).
- Deviations noted: none.
- First move: #26, visual snapshots of the pattern stories in both themes at phone and desktop widths, with baselines generated on Linux to match CI.

### Station 6 — Orchestration: GREEN (8/10)
- Sampled: the token pipeline, the copy pipeline, README/AGENTS.md against the code, the last four PRs end to end
- Evidence level: code, docs and process live
- Findings:
  - [verified] Tokens come from one source: `tokens/*.json` → Style Dictionary → generated SCSS, and the Theme Tokens story reads the same JSON. No hand-kept copies.
  - [verified] Copy comes from one source: `content/portfolio.md` feeds both the site (through the store) and every story (through `.storybook/portfolio.js`). No story writes its own version of site text.
  - [verified] Docs match the code: autodocs generates the props tables from the components; README and AGENTS.md describe the current token files, scripts, sections, `SectionHeading`/`ListRow` and output cleanup.
  - [verified] The PR template's checklist ties each change to the CHANGELOG, both themes, phone width, `play` tests and usage descriptions. PRs #40–#42 each followed it.
  - [verified] AGENTS.md still doesn't say that code and Storybook are canonical and there's no design library. It was asked for in #9's 2026-12-12 comment and was missed.
  - [verified] The Heirtag pages work on a full page load but not when reached through the Vue router: the client asks for `/api/heirtag/privacy`, which doesn't exist on a static site. The page's content pipeline (server API at build time, `_payload.json` in the browser) is out of step for client-side navigation.
- Not inspected: design ↔ code drift (no library).
- Deviations noted: no design library.
- First move: add the "code and Storybook are canonical; there is no design library" line to AGENTS.md.

### Station 7 — Governance & version control: GREEN (8/10)
- Sampled: PRs #14–#42, all open issues, the ruleset, CHANGELOG, the PR template
- Evidence level: process live
- Findings:
  - [verified] 18 PRs merged since the last inspection, all through the protected branch. The last three (#40–#42) used the PR template, closed their issues and added CHANGELOG entries citing their own numbers. Before the template, 5 of 15 had no closing reference.
  - [verified] CHANGELOG is dated (2026-12-10 → 2026-12-19, plus Unreleased) with a written rule for moving entries.
  - [verified] Tracker health: 17 issues closed since 2026-12-12; one open (#26, 7 days, labeled `scheduled`).
  - [verified] One known bug isn't in the tracker: in-site navigation to the Heirtag pages (found during #41, noted only in that PR's body).
  - [verified] No CONTRIBUTING guide. AGENTS.md and the PR template cover the same ground for a solo maintainer and their agents.
  - [verified] No releases or tags. With one consumer and continuous deploys, dated CHANGELOG sections serve that purpose.
- Not inspected: n/a
- Deviations noted: no versioned releases (one consumer).
- First move: file the Heirtag navigation bug.

### Station 8 — Feedback & adoption: YELLOW (7/10)
- Sampled: `pages/index.vue`, `pages/thank-you.vue`, the inspection history, open issues
- Evidence level: code and process live
- Findings:
  - [verified] Adoption by the one consumer is close to total: every page section is a component or built from them, and the three sections left in `pages/index.vue` now use `SectionHeading`, `TechnologyGrid`, `ExperienceItem` and `TextLink`. No hand-built copies were found.
  - [verified] The feedback loop is real and fast: inspection → work order → labeled issues → PRs. Every 2026-12-12 work-order item but one closed within a week.
  - [verified] The next inspection isn't on a calendar. The 2026-12-12 work order asked for an issue or scheduled task for it, and none exists. All three inspections so far were started by hand.
  - [reported] No visitor analytics or form feedback inform the system (not raised this pass; carried from intake).
- Not inspected: visitor-side usage (no analytics access).
- Deviations noted: one consumer, so "adoption" means use within the site.
- First move: create a GitHub issue (or a scheduled task) for the next deep inspection.

### Station 9 — Machine-readable docs & context: GREEN, provisional (8/10)
- Sampled: AGENTS.md, the Section Heading and List Row Docs pages, `/storybook/index.json`, token JSON
- Evidence level: docs live · generation test from PR #40
- Findings:
  - [verified] Machine-consumable raw materials: tokens as JSON and CSS custom properties; props from `defineProps` with comments, rendered as autodocs tables; the published Storybook index (`/storybook/index.json`, 200).
  - [verified] Usage rules are written as rules in AGENTS.md ("Don't copy another block's styles", "Build a section's heading with `SectionHeading`", "Write a plain `0` for zero") and in a consistent four-part description on every component.
  - [verified] The generation test ran on 2026-12-19 (PR #40): a fresh agent built a Projects section on-system (no new tokens or raw values, copy in content, a usage description and `play` test). It copied two layouts and hand-wrote an `sr-only` span where the docs had no answer. PRs #40 and #42 closed each gap.
  - [verified] No llms.txt or other AI-facing index outside the repo. For agents working in the repo, AGENTS.md is that index.
  - [verified] The descriptions are hand-written. Autodocs keeps the props true; the prose depends on the PR checklist.
- Not inspected: a re-run of the generation test after #40/#42.
- Deviations noted: none.
- First move: re-run the agent test (same Projects prompt) and confirm the copying is gone.

### Station 10 — Agent access: YELLOW (7/10)
- Sampled: the repo's agent surfaces, the published Storybook, the agent test
- Evidence level: repo and site live
- Findings:
  - [verified] The access surface is the repo itself: AGENTS.md, story files and usage descriptions are what Claude Code and other coding agents read, and the agent test shows they're enough to stay on-system.
  - [verified] No MCP server or queryable surface. An agent outside the repo (say, prototyping in a chat) has only the public Storybook and `index.json`.
  - [verified] No Code Connect, as there is no design library (deviation).
  - [verified] Repeatable AI workflows exist in practice (this inspection, the agent test, the PR template that agents fill in), but the agent test isn't written down anywhere as a procedure someone could re-run.
- Not inspected: a live test through a non-repo surface.
- Deviations noted: no design library, so no design-to-code bridge.
- First move: write the agent test down as a repeatable procedure (prompt, scope, what counts as a miss) next to the inspection files, then re-run it (Station 9).

## What changed since last inspection

| # | Station                         | 2026-12-12 | 2026-12-19 | Move |
|---:|:--------------------------------|-----------:|-----------:|-----:|
|  1 | Coverage & gaps                 |       7/10 |       8/10 |   +1 |
|  2 | Best practices                  |       7/10 |       8/10 |   +1 |
|  3 | Accessibility                   |       7/10 |       8/10 |   +1 |
|  4 | Shared language                 |       7/10 |       7/10 |    0 |
|  5 | Testing & validation            |       6/10 |       7/10 |   +1 |
|  6 | Orchestration                   |       6/10 |       8/10 |   +2 |
|  7 | Governance & version control    |       6/10 |       8/10 |   +2 |
|  8 | Feedback & adoption             |       6/10 |       7/10 |   +1 |
|  9 | Machine-readable docs & context |       6/10 |      8/10† |   +2 |
| 10 | Agent access                    |       5/10 |       7/10 |   +2 |
|    | **Overall**                     | **63/100** | **76/100** |  +13 |

**Lights turned off:** CHANGELOG gaps and no PR template (#24); stale README (#24); docs-only production deploys (#25); theme toggle label and keyboard tests (#27); layout `px` and orbit overflow (#28); local workarounds and story copies (#29); naming rules (#30); Typography story (#31); no autodocs or component descriptions and no agent test (#9). Also fixed outside the work order: published SQL dumps (#37), Storybook logs (#38), copied heading and row layouts (#39).

**New lights:** none red. New yellows: axe covers only the dark theme; phones have no section navigation; `FormField` focus and error look the same; the Heirtag navigation bug isn't filed.

**Still open from the 2026-12-12 work order:** #26 (visual regression); the cadence item (an issue for the next inspection); the AGENTS.md "no design library" line from #9's comment. Station 4 didn't move because the rules are now written down but nothing enforces them.

## Related course lessons

- **Visual regression (Station 5):** [Station 5: Testing & Validation](https://learn.bradfrost.com/lessons/76552059), AI and Design Systems. It covers the gap that's left here (green checks with no visual regression) and how to generate coverage with an LLM. Paid course; enrollment required.
- **Inspection cadence (Station 8):** [Station 8: Feedback & Adoption](https://learn.bradfrost.com/lessons/76569404), AI and Design Systems. It names "inspection treated as one-and-done" as a warning sign, which is the one habit this system hasn't set up. Paid course; enrollment required.
- **Agent access (Station 10):** [Station 10: Agent Access](https://learn.bradfrost.com/lessons/76569538), AI and Design Systems. Useful if you want the system reachable from outside the repo (an MCP or similar). Paid course; enrollment required.

Course information: https://learn.bradfrost.com/

## Next service

- Work order: `ds-inspection/work-orders/2026-12-19-work-order.md`
- Recommended cadence: deep inspection quarterly; everyday checks to wire into CI: visual snapshots (Station 5), axe in both themes (Station 3), a naming check (Station 4)
- Re-inspect by: 2027-03-19, or after #26 lands and the agent test is re-run

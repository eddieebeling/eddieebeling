# Multi-Point Inspection Report — eddieebeling.com design system

_Inspected: 2026-12-11 · Technician: Claude Code (Opus 5.5) · Previous inspection: first inspection_
_Vehicle profile: `ds-inspection/GARAGE.md` (checked in 2026-12-11)_

## The short version

The foundations are good for a one-person system. There's a real token pipeline (JSON → Style Dictionary → CSS variables), text contrast passes in both themes, the 4 components use honest semantic markup, and `AGENTS.md` is a better agent rules file than most teams have. The biggest gap is that almost nothing checks the system automatically. A Netlify deploy preview builds each PR, but nothing requires it to pass, and there are no tests, no a11y scan and no visual regression, so every token or CSS change ships on trust. Second, most of the system still lives as page markup in `pages/index.vue` and is copied by hand into 6 Storybook "pattern" stories. You can see the cost in your working tree right now: changing one technology name took matching edits to both `content/portfolio.md` and `TechnologyGrid.stories.js`. Third, a few real accessibility issues remain: form-field borders fall below 3:1 in both themes, and the scrolling capabilities strip has no pause control. **The single next move:** add a GitHub Actions workflow that runs the build, axe and Storybook interaction checks on every PR.

**Overall: 50/100.** Treat it as a conversation starter, not a grade. Fix the reds, schedule the yellows, re-run on a cadence.

## Inspection sheet

|  # | Station                         | Quality      | Light |      Score |
|---:|:--------------------------------|:-------------|:-----:|-----------:|
|  1 | Coverage & gaps                 | Complete     |  🟡   |       5/10 |
|  2 | Best practices                  | Sound        |  🟡   |       6/10 |
|  3 | Accessibility                   | Sound        |  🟡   |       5/10 |
|  4 | Shared language                 | Sound        |  🟡   |       6/10 |
|  5 | Testing & validation            | Sound        |  🔴   |       3/10 |
|  6 | Orchestration                   | Synchronized |  🟡   |       5/10 |
|  7 | Governance & version control    | Extensible   |  🟡   |       4/10 |
|  8 | Feedback & adoption             | Extensible   |  🟡   |       5/10 |
|  9 | Machine-readable docs & context | AI-Ready     |  🟡   |       6/10 |
| 10 | Agent access                    | AI-Ready     |  🟡   |       5/10 |
|    | **Overall**                     |              |       | **50/100** |

**Lights:** 🟢 0 green · 🟡 9 yellow · 🔴 1 red · 0 not inspected

**Key:** 🔴 Red (0–3): broken or missing; the light is ON · 🟡 Yellow (4–7): drift or gaps; schedule a fix · 🟢 Green (8–10): healthy, no action needed · **N/I**: not inspected (no evidence access; never guessed)

## Evidence basis

- Access used this pass:
  - **Code:** live. I read all 4 `.vue` components, all of `main.scss`, both token files, `build.js`, `pages/index.vue`, `app.vue` and the store.
  - **Docs:** live at the source level. I read the Storybook config and 6 of the 13 stories; the built Storybook was not opened in a browser.
  - **Process:** live. `git log` plus the GitHub API after `gh auth login` (PRs, PR checks and reviews, issues, branch protection, rulesets, releases).
  - **Design library:** none.
- Contrast was computed with a script directly from `tokens/dark.json` and `tokens/light.json` (WCAG 2.x relative luminance, with alpha borders blended over their surface).
- Findings tagged `[verified]`: 58 · `[reported]`: 2
- Neither generation test (Station 9) nor live agent test (Station 10) was run, so neither station can score above provisional.

## Station records

### Station 1 — Coverage & gaps: YELLOW (5/10)
- Inventory: 0 in design · 4 Vue components in code (`Button`, `TextLink`, `NavLink`, `SiteHeader`) plus about 10 CSS-only patterns · 13 stories (whole repo swept)
- Evidence level: design none · code live · docs live (source)
- Findings:
  - [verified] **Most of the system is CSS plus page markup, not components.** These exist only as BEM blocks in `main.scss` with markup in `pages/index.vue`: eyebrow, section label, hero, capabilities strip, technology grid, experience row (`career__row`), contact section, form controls (`contact-form__control` for input, select and textarea), footer, and the theme toggle (`site-header__theme-toggle`). Each has to be copied, not reused.
  - [verified] **Tokens cover color, font family and font size only.** Not tokenized: line-height (10 distinct values, `.92` to `1.85`), letter-spacing (12 distinct values, `-.08em` to `.18em`), motion (`.2s ease` / `.25s ease` repeated inline), the breakpoint (`800px` written 9 times), layout widths (`1180px`, `96px`), radius, and shadow offsets (`22px 30px 0`).
  - [verified] **No token tiers.** Both theme files are one flat semantic layer with no primitive palette underneath. `font` and `font-size` are duplicated value for value in `dark.json` and `light.json`, even though they never change by theme.
  - [verified] **`size()` is a unit converter, not a spacing scale.** There are 62 distinct `size()` arguments across `main.scss` and the components (for example `size(2.875)`, `size(18.75)`, `size(20.625)`). That gives the consistency of rem units without the consistency of a scale.
  - [verified] **States are missing.** `Button` accepts `disabled` but has no `:disabled` or `[aria-disabled]` styling: it keeps the pointer cursor and the hover lift, so the "Disabled" story looks identical to "Primary". There's no error/invalid state in the system. The `FormControls` "States" story fakes one with an inline `style="color: var(--ee-theme-contrast)"`.
  - [verified] Every Vue component and every CSS pattern except the capabilities strip and the thank-you page has at least one story, so docs exist.
- Not inspected: design-side inventory (no library).
- Deviations noted: no npm distribution (single consumer); no design library.
- First move: add the missing `Button` disabled state, then extract `FormField` (label, control and error) as the first component built from CSS-only markup.

### Station 2 — Best practices: YELLOW (6/10)
- Sampled: `Button.vue`, `TextLink.vue`, `NavLink.vue`, `SiteHeader.vue`, `main.scss`, `pages/index.vue`; stories for Button, FormControls and ExperienceItem
- Evidence level: code live · docs live (source) · design none
- Findings:
  - [verified] *(industry)* **Semantic markup is solid.** `Button` renders `<a>` or `<button>` based on `href`, handles `type` and `disabled` correctly for each, and manages `aria-disabled` and `tabindex` on disabled links. The form uses real `<label>` wrappers and `autocomplete` attributes. Props have validators.
  - [verified] *(org)* **House conventions are followed.** Template comes before script setup, BEM, `--ee-theme-` variables, unscoped SCSS blocks with `@use functions`, and stories import components. AGENTS.md is being honored.
  - [verified] *(industry)* **Fixed dimensions where fluid ones belong.** Header `height: 96px` (76px on mobile), `.shell` `calc(100% - 96px)`, hero `min-height: 700px`, contact `min-height: 610px`, career grid columns `125px 1fr 230px`, and contact ring decorations at `600px` and `300px`. With these, long content or a larger default font size can clip or overflow.
  - [verified] *(industry)* **No logical properties.** `margin-left: auto` (header), `padding-left` hover shift (career row), `left` and `right` offsets for the stamp and caption, `text-align: right` (company), `margin-left` on `text-link__icon`. Low real risk for an English-only portfolio, but every one of them breaks in RTL.
  - [verified] *(format: Storybook)* **Stories are visual-only.** There's no `tags: ['autodocs']`, no component description, no usage guidance or do/don't. The only argType descriptions are "Default slot content" and one note on `external`.
  - [verified] *(format: Storybook)* **Pattern stories copy raw markup and inline styles** (`style="width: min(100%, 72rem)"`, `style="display: grid; gap: 2rem"`) instead of rendering a component. This is allowed today only because those patterns aren't components yet.
- Not inspected: the built Storybook UI; `pages/thank-you.vue` beyond the CSS.
- Deviations noted: none.
- First move: replace fixed heights with `min-height` or padding and replace the hard-coded `125px`/`230px` grid columns. Then switch `left`/`right`/`margin-left` to `inset-inline-*` and `margin-inline-start` in one mechanical pass.

### Station 3 — Accessibility: YELLOW (5/10)
- Sampled: `Button`, `TextLink`, `NavLink`, `SiteHeader` theme toggle, contact form, capabilities strip, and page landmarks · Themes checked: dark and light · Design side: not reachable (no library)
- Evidence level: code and tokens live; contrast computed from code tokens only
- Findings:
  - [verified] **Text contrast passes everywhere in both themes**, computed from `tokens/*.json`. The lowest pairings are light `text.placeholder` on `surface.strip` at 4.59:1 and dark `accent` on `surface.raised` at 4.76:1. Button foreground on background: dark 16.64:1, light 5.96:1. A real green inside this station.
  - [verified] **Form-field boundaries fail WCAG 1.4.11 (non-text contrast, 3:1).** `.contact-form__control` has no box, only a `border-bottom` in `border.control`, which computes to **2.12:1** (dark, on `surface.raised`) and **1.92:1** (light). That line is the only visual cue that a field exists. `border.link` (the TextLink underline) is 2.99:1 dark and 2.17:1 light, but that's decorative because link text contrast carries it.
  - [verified] **The capabilities strip has no pause control (WCAG 2.2.2, Pause, Stop, Hide).** `.capabilities__track` loops forever (`scroll 36s linear infinite`). `prefers-reduced-motion` stops it (good), but other users get no pause or stop control.
  - [verified] **The capabilities list is rendered twice** (`[...content.capabilities, ...content.capabilities]`) with no `aria-hidden` on the duplicate, so screen readers read every capability twice.
  - [verified] **`aria-label` sits on elements with no role**: `.hero__visual`, `.capabilities` and `.technologies__list`. A label on an element with no role is prohibited by ARIA and ignored by most screen readers, so the label you wrote goes unheard. Fix: add `role="img"` or `role="list"`/`listitem` as appropriate, or move the text into visible or `sr-only` content.
  - [verified] **Landmarks are off.** `<footer class="site-footer">` sits inside `<main id="top">`, so it isn't exposed as a contentinfo landmark. `SiteHeader` renders a `<nav>` with no surrounding `<header>`.
  - [verified] **Focus styling doesn't match hover styling.** `Button`, `TextLink`, `NavLink`, the wordmark, and the social and footer links get custom hover styles but no `:focus-visible` style, so they fall back to the browser default ring. That's visible, so not a WCAG failure, but inconsistent. Only the theme toggle and form controls define focus. Form-control focus is a 1px border-bottom color change with `outline: none`, which is thin.
  - [verified] **External links in the contact section aren't consistent.** The social links' `↗` glyph isn't `aria-hidden` (TextLink's is), and there's no "opens in new tab" text for `target="_blank"`.
  - [verified] No automated a11y check exists anywhere: no axe, no `@storybook/addon-a11y`, no Lighthouse CI.
  - [verified] No per-component a11y notes in the stories.
- Not inspected: actual keyboard tab-through and screen-reader pass (not done in a browser); design-side contrast (no library).
- Deviations noted: none.
- First move: add `@storybook/addon-a11y` and an axe run in CI, then darken `border.control` in both token files until it reaches 3:1.

### Station 4 — Shared language: YELLOW (6/10)
- Swept: all 4 component APIs, every token name in both theme files, all 13 Storybook titles, and the BEM block names in `main.scss`
- Evidence level: code and docs live · design none
- Findings:
  - [verified] **The naming scheme is written down.** AGENTS.md documents BEM, the `--ee-theme-` prefix, and "semantic token names; do not name tokens after literal colors". No token is named after a raw color. Good.
  - [verified] **Component props agree with each other.** `href` and `icon` mean the same thing in `Button` and `TextLink`, and the icon is a trailing glyph, `aria-hidden`, in both.
  - [verified] **The token named "contrast" is confusing.** `contrast`, `contrast-surface`, `contrast-surface-hover` and `contrast-foreground` are the lime (dark) / blue (light) *call-to-action accent*. They sit next to a separate `accent` and `accent-emphasis`, and the word collides with WCAG "contrast". An agent or a future you will reasonably guess wrong.
  - [verified] **The semantic tier mixes roles with component names.** `text.footer`, `text.note`, `text.on-strip`, `text.label` and `contact.ring*`/`contact.glow` are component-scoped tokens in the same flat set as role tokens like `text.primary`. `font-size.brand`, `.navigation`, `.action` and `.meta` are four names for the same `0.75rem`, and `emphasis` and `symbol` both equal `1.125rem`.
  - [verified] **Storybook titles don't follow one pattern.** "Design System/Buttons" (plural) vs the `Button` component; "Site Header" is ungrouped while the others sit under "Design System/" or "Patterns/"; "Patterns/Footer" vs the `site-footer` block.
  - [verified] Nothing enforces the conventions: no stylelint, BEM linter or token-name check.
- Not inspected: design-side names (no library).
- Deviations noted: none.
- First move: rename the `contrast*` tokens to a role name such as `action`, `action-surface` or `action-foreground`. It's a single-consumer rename, so a find-and-replace across `main.scss`, the components and the token files is the whole migration.

### Station 5 — Testing & validation: RED (3/10)
- Inspected: the `tests/` directory, CI configuration, `package.json` scripts, `netlify.toml`
- Evidence level: code live · process live (GitHub API)
- Findings:
  - [verified] **No tests.** `tests/` exists and is empty. `package.json` has no test script or test framework.
  - [verified] **No CI of your own, and no required checks.** There's no `.github/` directory. The only pre-merge signal is the Netlify deploy preview on PRs: PR #1 shows "Pages changed", "Header rules" and "Redirect rules" checks. That runs `npm run generate`, so build errors surface before merge. But `master` has no branch protection or rulesets, so nothing *requires* those checks to pass, and a direct push skips them entirely.
  - [verified] **No visual regression**, even though 13 stories already exist and would make a ready-made baseline (Chromatic, or Storybook test-runner with screenshots). Every token edit is a gamble.
  - [verified] **No a11y, lint or style checks** (no ESLint, stylelint or axe).
  - [verified] The only validation in place is the manual checklist in AGENTS.md (`git diff --check`, `npm run generate`, check both themes and mobile). It's useful and well-written, but it depends on someone, human or agent, remembering to run it.
  - [verified] **Copilot code review ran on PR #1** (`copilot-pull-request-reviewer`, COMMENTED). That's an AI reviewer in the loop, but there's no rubric or eval judging AI-produced output beyond it and the AGENTS.md checklist.
- Not inspected: Netlify site settings beyond the checks visible on PRs.
- Deviations noted: none.
- First move: add `.github/workflows/ci.yml` running `npm ci`, `npm run generate` (which already builds Storybook) and `@storybook/test-runner` with axe against the built Storybook.

### Station 6 — Orchestration: YELLOW (5/10)
- Diffed: `pages/index.vue` against 6 pattern stories (Hero, Contact, Experience Item, Technology Grid, Footer, Responsive Layouts); token JSON against the generated SCSS and the ThemeTokens story
- Token diff: not run against a design library (none exists). Code-side check: generated `_tokens-*.scss` come from `build.js`, and the ThemeTokens story imports the JSON directly.
- Evidence level: code and docs live · design none
- Findings:
  - [verified] **The token pipeline has one source.** JSON goes through Style Dictionary to SCSS. The `ThemeTokens` story reads `tokens/*.json` at runtime, so token docs can't drift. Good.
  - [verified] **`SiteHeader.stories.js` renders the real component with the real store.** That's the right pattern, and the one the other patterns should follow.
  - [verified] **Pattern stories are hand-maintained copies of the page.** `ExperienceItem`, `HeroSection`, `TechnologyGrid`, `ResponsiveLayouts` and `Typography` stories hard-code markup and copy (for example "Dot Foods" and the full technologies list) that also lives in `pages/index.vue` and `content/portfolio.md`.
  - [verified] **The drift is happening in your working tree right now.** The uncommitted diff changes `"Claude Design"` to `"Claude"` in *both* `content/portfolio.md` and `TechnologyGrid.stories.js`. The edit is right; the problem is that it took two edits. The next time one of them is forgotten, Storybook will be wrong and nothing will catch it.
  - [verified] **Values are duplicated inside the token source.** `font` and `font-size` are copied identically into both theme files, so a type-scale change has to be made twice.
- Not inspected: design↔code parity (no library).
- Deviations noted: no design library.
- First move: turn `career__row` into an `ExperienceItem.vue` component used by both the page and the story, with story args pulled from `content/portfolio.md` where practical. Then repeat for each section.

### Station 7 — Governance & version control: YELLOW (4/10)
- Inspected: `git log` (109 commits), branches, tags, repo artifacts, plus via the GitHub API: all PRs, PR checks and reviews, issues, branch protection, rulesets and releases
- Evidence level: process live
- Findings:
  - [verified] **Change rules exist for agents.** AGENTS.md's "Git and change scope" section and Validation section effectively serve as the contribution guide.
  - [verified] **Branch-and-PR workflow has started.** `button-textlink-components` was merged as PR #1, and `navlink-component` is the current branch. Earlier history (through 2026-12-05) is direct commits to master.
  - [verified] **`master` is unprotected.** The branch protection API returns 404 "Branch not protected", and the rulesets list is empty. Every gate in this system is optional.
  - [verified] **PR #1 itself is well formed:** a clear summary and a change list (including "Update AGENTS.md styling conventions to match", which is the habit Station 9 wants). It's the only PR in the repo's history.
  - [verified] **`navlink-component` is pushed with no PR yet** (1 commit ahead of `master`). If it merges the same way as PR #1, it will be the second change through the PR path.
  - [verified] Issues are enabled but have never been used (0 open, 0 closed). There are no GitHub releases, no CHANGELOG, no git tags, and `package.json` is still `0.1.0`. The system's change history lives only in commit messages and one PR body.
  - [verified] Commit messages are uneven: "Update index.vue", "Update main.scss" and "Update package.json" tell a future reader nothing.
  - [reported] Ownership is clear (Eddie, solo). That's appropriate for the frame.
- Not inspected: nothing blocked; the process side was fully reachable.
- Deviations noted: no semver releases (single consumer). The frame keeps this a yellow, not a red.
- First move: protect `master` (require a PR plus the Netlify deploy-preview check now, and the Station 5 CI check once it exists), then open the NavLink PR through that path.

### Station 8 — Feedback & adoption: YELLOW (5/10)
- Measured: a grep of `pages/index.vue` and `SiteHeader.vue` for component usage against hand-rolled equivalents
- Evidence level: code live
- Findings:
  - [verified] **Adoption inside the one consumer:** `Button` 2 uses, `TextLink` 3 uses, `NavLink` 1 (looped in `SiteHeader`).
  - [verified] **The page still hand-rolls system-shaped things.** 3 link styles bypass `TextLink`/`NavLink` (`contact__social-link`, 2× `site-footer__link`). The theme toggle is a bespoke `<button>` and doesn't use `Button`. All form controls are raw markup. These aren't failures yet; they're the backlog the system hasn't reached.
  - [verified] **The feedback loop is built in.** The maintainer and the only consumer are the same person, so the "distance between system and product" this station measures is about zero. Credit where due.
  - [verified] **No inspection cadence existed before today.** This is the first run.
- Not inspected: analytics on the live site (out of scope).
- Deviations noted: single consumer, so cross-team adoption metrics don't apply.
- First move: put the re-inspection on the calendar (below). Track how many hand-rolled patterns remain in `index.vue` as the system's adoption number.

### Station 9 — Machine-readable docs & context: YELLOW (6/10)
- Inventoried: AGENTS.md, token JSON, Vue `defineProps` with validators, Storybook stories · Generation test: **not run**
- Evidence level: code and docs live
- Findings:
  - [verified] **AGENTS.md is a strong, rule-phrased context file.** It covers architecture, the content source of truth (including factual guards like the Mount Sterling and Scottsdale locations), BEM, token naming, `size()` units and validation steps. Most of it is written as rules ("Use…", "Do not…").
  - [verified] **Raw materials are machine-friendly.** DTCG-style token JSON (`value`/`type`), and props with types, defaults and validators.
  - [verified] **There's no per-component usage layer.** No component descriptions, when-to-use and when-not-to-use (for example `Button` vs `TextLink` for an action that navigates), a11y contracts, or composition rules. An agent learns *what* `Button` accepts, not *when* to pick it.
  - [verified] No llms.txt or component manifest, and no Storybook autodocs, so docs don't generate from source.
  - [verified] **Part of AGENTS.md has gone stale.** It says Pinia holds "theme state", but `SiteHeader.vue` keeps theme in a local `ref` plus `localStorage`; `stores/siteContent.js` holds content only. Hand-written context drifts too.
- Not inspected: the generation test, so even a strong score here would only be provisional.
- Deviations noted: none.
- First move: fix the Pinia/theme line in AGENTS.md. Then add a short "Components" section listing each component's purpose, when to use it and when not to, or turn on Storybook autodocs with `description` docs so it comes from source.

### Station 10 — Agent access: YELLOW (5/10)
- Surfaces mapped: repo-local AGENTS.md (auto-loaded by Claude Code and Codex) · no MCP · no Code Connect · Live test: **not run**
- Evidence level: code live
- Findings:
  - [verified] **AGENTS.md reaches the agent.** It was loaded into this session automatically. For a solo, single-repo system, the in-repo rules file *is* the right access surface; an MCP server would be overbuilt here.
  - [verified] No MCP server, Storybook MCP or Code Connect. Code Connect isn't applicable without a design library.
  - [verified] No documented, repeatable AI workflows (for example "scaffold a component: `.vue` + story + AGENTS.md entry"). The NavLink PR followed the pattern, but by example rather than by recipe.
  - [reported] The AI tools in daily use are Claude Code and Codex (inferred from `.openai/hosting.json` and the "Codex"/"Claude" entries in the technology list).
- Not inspected: the live test (have an agent build a new section using only the system and grade it).
- Deviations noted: MCP and Code Connect are intentionally skipped for the solo frame.
- First move: run the live test. Ask an agent to add a "Projects" section using only existing components and tokens, and log every invented class, hardcoded value or bypassed component. Feed what it gets wrong back into AGENTS.md.

## Related course lessons

These are optional further reading. None of them is evidence about your system.

- **Station 5 red: no tests, no CI.** [Station 5: Testing & Validation](https://learn.bradfrost.com/lessons/76552059). Course: *AI and Design Systems*. It walks through the exact gap pattern found here (no CI, no linting, no visual regression) and how to have an LLM produce the coverage report and wiring. Paid course; enrollment required.
- **Station 6: pattern stories copied from page markup.** [Station 6: Orchestration](https://learn.bradfrost.com/lessons/76552067). Course: *AI and Design Systems*. It traces drift between code and docs back to process, which fits the double edit in your working tree. Paid course; enrollment required.
- **Station 3: non-text contrast and token-level fixes.** [Station 3: Accessibility](https://learn.bradfrost.com/lessons/76519781). Course: *AI and Design Systems*. It covers retuning the token system so contrast passes at the token level, which is exactly the `border.control` fix. Paid course; enrollment required.

Course information: https://learn.bradfrost.com/

## Next service

- Work order: `ds-inspection/work-orders/2026-12-11-work-order.md`
- Recommended cadence: deep inspection quarterly. Everyday checks to wire into CI: Station 5 (build plus Storybook test-runner), Station 3 (axe on every story), and Station 6 (visual snapshots of the pattern stories).
- Re-inspect by: 2027-03-11

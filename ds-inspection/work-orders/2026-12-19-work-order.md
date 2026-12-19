# Work Order — eddieebeling.com design system

_From inspection: `reports/2026-12-19-inspection.md` · Written: 2026-12-19_

Reds get fixed now. Yellows get scheduled. Greens get left alone (and celebrated). Every item cites its station and evidence — no vibes-based work items. The team owns prioritization; this is the technician's recommendation.

## 🔴 Fix now (reds)

None. No station is red.

## 🟡 Schedule (yellows)

### 1. Add visual regression for the pattern stories ([#26](https://github.com/eddieebeling/eddieebeling/issues/26))
- **Station:** 5, Testing & validation · **Evidence:** [verified] no screenshot comparison in `.github/workflows/ci.yml`; PRs #35, #40, #41 and #42 each needed hand-run pixel comparisons.
- **First move:** snapshot each `Patterns/` story in both themes at 375 and 1280px with Playwright, commit the baselines, and fail CI on a difference. Generate the baselines on Linux (in CI, or in the Playwright Docker image) so fonts match.
- **Done when:** a PR that moves a pattern by a pixel fails "Build and test", and AGENTS.md says how to accept an intended change.
- **Effort:** M
- **Suggested timing:** next

### 2. Run axe in both themes in CI ([#43](https://github.com/eddieebeling/eddieebeling/issues/43))
- **Station:** 3, Accessibility (and 5) · **Evidence:** [verified] `.storybook/test-runner.js` never sets the light theme, so all 44 axe checks run in dark only.
- **First move:** run each story a second time with `data-theme="light"` in `preVisit` (or add a second test-runner pass with the theme global set to light).
- **Done when:** a light-theme contrast failure in any story fails CI.
- **Effort:** S
- **Suggested timing:** with #26, since both touch the test-runner

### 3. Fix the Heirtag in-site navigation bug ([#44](https://github.com/eddieebeling/eddieebeling/issues/44))
- **Station:** 7, Governance (and 6) · **Evidence:** [verified] opening `/heirtag/privacy` through the Vue router requests `/api/heirtag/privacy`, which 404s on the static site; it's noted only in PR #41's body.
- **First move:** file the issue. For the fix, make client-side navigation read the prerendered payload (or link to these pages with a full page load), then add a check that navigates there in the browser.
- **Done when:** the issue exists; once fixed, an in-site link to a Heirtag page renders it.
- **Effort:** S to file, M to fix
- **Suggested timing:** file now; fix before anything on the site links to these pages

### 4. Put the next inspection on a calendar ([#45](https://github.com/eddieebeling/eddieebeling/issues/45))
- **Station:** 8, Feedback & adoption · **Evidence:** [verified] no issue or scheduled task for the next inspection; this was item "Cadence" in the 2026-12-12 work order.
- **First move:** create an issue labeled `inspection` titled "Deep inspection, 2027-03-19", or set up a scheduled task.
- **Done when:** the next inspection exists somewhere other than memory.
- **Effort:** S
- **Suggested timing:** now

### 5. Write down and re-run the agent test ([#46](https://github.com/eddieebeling/eddieebeling/issues/46))
- **Station:** 9 and 10 · **Evidence:** [verified] the test ran once (PR #40) before #40 and #42 fixed its findings; the procedure exists only in that PR's body.
- **First move:** add `ds-inspection/agent-test.md` with the prompt ("add a Projects section using only the existing system"), scope, and what counts as a miss. Then run it in a throwaway worktree.
- **Done when:** a fresh agent builds the section with `SectionHeading` and `ListRow` and copies no styles; Station 9 becomes a confirmed green.
- **Effort:** S
- **Suggested timing:** this week

### 6. Give phones a way to reach each section ([#47](https://github.com/eddieebeling/eddieebeling/issues/47))
- **Station:** 1, Coverage (and 3) · **Evidence:** [verified] `.site-header__links { display: none; }` under `$breakpoint-mobile` in `main.scss`, with nothing in its place.
- **First move:** decide between a menu button (disclosure with `aria-expanded`) and a short in-page link list, and build it from `NavLink`, with a `play` test for the keyboard.
- **Done when:** every section is reachable from the header at 375px, in both themes, with a keyboard test.
- **Effort:** M
- **Suggested timing:** this quarter

### 7. Say in AGENTS.md that code and Storybook are canonical ([#48](https://github.com/eddieebeling/eddieebeling/issues/48))
- **Station:** 6, Orchestration · **Evidence:** [verified] no mention of a design library or of which source is canonical in AGENTS.md; asked for in #9's 2026-12-12 comment.
- **First move:** add one line under "Source of truth": there's no design library; the components and their stories are the system.
- **Done when:** an agent (or the next inspection) can learn it from the repo.
- **Effort:** S
- **Suggested timing:** next docs PR

### 8. Tell focus and error apart in `FormField`
- **Station:** 2, Best practices (and 3) · **Evidence:** [verified] `&__control:focus, &__control[aria-invalid="true"]` share one rule in `FormField.vue`.
- **First move:** give the error state its own token-based style, and add the focused-and-invalid case to the FormField stories.
- **Done when:** the Error story looks different from a focused field, and both pass axe in both themes.
- **Effort:** S
- **Suggested timing:** this quarter

### 9. Check the naming rules in CI
- **Station:** 4, Shared language · **Evidence:** [verified] the naming rules are in AGENTS.md, and every component follows them today, but nothing checks them.
- **First move:** a short Node script in CI: each component's `<style>` block starts with its kebab-case file name, and each story title is `Design System/` or `Patterns/` plus the title-cased name.
- **Done when:** a PR with a mismatched block or story title fails CI.
- **Effort:** S
- **Suggested timing:** this quarter

### 10. Decide on the link underline contrast (optional)
- **Station:** 3, Accessibility · **Evidence:** [verified] `border.link` is 2.93:1 (dark) and 2.20:1 (light) against the page.
- **First move:** decide whether default text links need a stronger underline, since it's their only cue when they share the text color. If yes, raise `border.link` in both theme files.
- **Done when:** the decision is recorded (in the token or the TextLink description).
- **Effort:** S
- **Suggested timing:** whenever

## 🔧 Access upgrades (sharper next inspection)

- Connect a design-systems knowledge MCP (for example `claude mcp add --transport http design-systems https://design-systems-mcp.southleft.com/mcp`) so Station 1's benchmark is citable rather than from memory.
- Visitor analytics or a form-feedback path would give Station 8 more than one consumer's view. Optional for a portfolio.

## 🟢 Keeping the greens green

- **Station 1, Coverage:** keep the AGENTS.md rule that new sections are components with `SectionHeading` and `ListRow`; re-run the agent test after big changes.
- **Station 2, Best practices:** the PR checklist plus `space()` failing the build. A Stylelint rule against physical properties and hex literals would lock in today's zero counts.
- **Station 3, Accessibility:** item 2 (axe in both themes) is what keeps this green without hand checks.
- **Station 6, Orchestration:** keep tokens and copy single-source; any new story imports copy from `.storybook/portfolio.js`.
- **Station 7, Governance:** keep using the PR template; move CHANGELOG entries in the next PR, as the rule says.
- **Station 9, Machine-readable docs:** a usage description on every new component (already in the PR checklist), and item 5.

## Cadence

- Re-inspect (deep, all stations): 2027-03-19, or after items 1 and 5 land
- Everyday checks to wire into CI now: visual snapshots (item 1), axe in both themes (item 2), naming check (item 9)
- Owner of this work order: Eddie Ebeling · Review: items 1–7 are GitHub issues (#26, #43–#48), so the tracker stays the source of truth. Items 8–10 are small and not filed yet

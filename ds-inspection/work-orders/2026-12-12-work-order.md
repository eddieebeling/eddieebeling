# Work Order — eddieebeling.com design system

_From inspection: `reports/2026-12-12-inspection.md` · Written: 2026-12-12_

Reds get fixed now. Yellows get scheduled. Greens get left alone (and celebrated). Every item cites its station and evidence — no vibes-based work items. The team owns prioritization; this is the technician's recommendation.

**Shipping constraint:** Netlify production deploys are paused until 2026-12-20 (free-plan credits). Everything below can be built, reviewed and tested by CI before then. Bundle related items into a few PRs and merge them together after the 20th, so they cost one production deploy. Items marked _no deploy needed_ change only docs, stories or repo files, and can merge any time once item 4's skip rule is in place.

## 🔴 Fix now (reds)

No red lights this pass. The one from 2026-12-11 (no CI) is off.

## 🟡 Schedule (yellows)

Ordered by leverage.

### 1. Finish issue #9: autodocs, component descriptions, then the agent test ([#9](https://github.com/eddieebeling/eddieebeling/issues/9))
- **Station:** 9 Machine-readable docs, 10 Agent access · **Evidence:** [verified] no autodocs, no component descriptions, no llms.txt; the agent test has never been run (both stations capped at provisional)
- **First move:** add `@storybook/addon-docs`, turn on `tags: ['autodocs']` in `.storybook/preview.js`, and write `parameters.docs.description.component` for each of the 14 components: purpose, when to use, when not to (for example `Button` vs `TextLink`), and accessibility notes. Add one AGENTS.md line saying code and Storybook are canonical and there's no design library.
- **Then:** run the agent test from #9 (build a "Projects" section from the repo's context alone) and turn every miss into a doc fix or an AGENTS.md rule.
- **AI assist:** the agent can draft every description from the component source and stories; Eddie checks the "when not to use" guidance, since that's judgment.
- **Done when:** every component has a Docs page with a description, and the agent test's output has no invented classes, hard-coded values or bypassed components (or every miss is now a rule).
- **Effort:** M · **Suggested timing:** this week (_no deploy needed_)

### 2. Make the CHANGELOG match its own rule, and add a PR template ([#24](https://github.com/eddieebeling/eddieebeling/issues/24))
- **Station:** 7 Governance · **Evidence:** [verified] PRs #14–#17 and #20–#22 have no entries; entries for #13, #18 and #19 cite issue numbers
- **First move:** backfill entries for PRs #13–#22 using PR numbers (the agent can draft them from PR titles and bodies). Add `.github/pull_request_template.md` with a short checklist: CHANGELOG updated, both themes checked, mobile checked, `play` test added for new behavior.
- **Done when:** every merged PR since #12 has a CHANGELOG line citing its PR number, and new PRs open with the template.
- **Effort:** S · **Suggested timing:** this week (_no deploy needed_)

### 3. Bring the README up to date ([#24](https://github.com/eddieebeling/eddieebeling/issues/24))
- **Station:** 6 Orchestration · **Evidence:** [verified] the token section omits `tokens/base.json` and `_tokens-base.scss`; the project structure describes `pages/index.vue` as holding the theme toggle and doesn't mention `components/` or `stores/`
- **First move:** rewrite the Theme tokens and Project structure sections to match the repo; link AGENTS.md for conventions instead of repeating them.
- **Done when:** every path and file named in the README exists and does what the README says.
- **Effort:** S · **Suggested timing:** with item 2 (_no deploy needed_)

### 4. Stop docs-only changes from using production deploys ([#25](https://github.com/eddieebeling/eddieebeling/issues/25))
- **Station:** 8 Feedback & adoption (shipping cadence) · **Evidence:** [reported] Netlify credits ran out on 2026-12-12; every merge to `master` triggers a full production build, including Storybook
- **First move:** add an `ignore` command to `netlify.toml` that skips the build when a change only touches files the site doesn't use (`*.md`, `ds-inspection/`, `.github/`). Check first, in Netlify's docs, how skipped builds affect the required deploy-preview check.
- **Done when:** a docs-only PR merges without a production deploy, and a site change still deploys.
- **Effort:** S · **Suggested timing:** in the first bundle after 2026-12-20

### 5. Add visual regression for the pattern stories ([#26](https://github.com/eddieebeling/eddieebeling/issues/26))
- **Station:** 5 Testing & validation, 6 Orchestration · **Evidence:** [verified] no screenshot comparison in CI; today's PRs relied on hand-run pixel comparisons against the live site
- **First move:** in the Storybook test runner, screenshot each pattern story in both themes at desktop and mobile widths, and fail on differences from committed baselines. Start with Hero, Contact, Experience Item, Technology Grid and Site Footer.
- **AI assist:** the agent can wire up the runner and baselines; Eddie approves baseline updates, since that's where intentional design changes get accepted.
- **Done when:** a one-token color change makes CI fail with a visible diff, and accepting it is a deliberate baseline update.
- **Effort:** M · **Suggested timing:** before the next token or spacing change

### 6. Fix the theme toggle's label and add keyboard tests ([#27](https://github.com/eddieebeling/eddieebeling/issues/27))
- **Station:** 3 Accessibility · **Evidence:** [verified] `ThemeToggle` changes its `aria-label` while also setting `aria-pressed`; only one story (`FocusRing`) uses the keyboard
- **First move:** give the toggle a fixed accessible name (for example "Light theme") and let `aria-pressed` carry the state; keep the visible text in step with the name (WCAG 2.5.3). Add Enter/Space assertions to the ThemeToggle and Capabilities stories.
- **Done when:** a screen reader announces the same name in both states, and both stories pass by keyboard alone.
- **Effort:** S · **Suggested timing:** this sprint

### 7. Replace layout `px` values with `size()` and fix the orbit overflow ([#28](https://github.com/eddieebeling/eddieebeling/issues/28))
- **Station:** 2 Best practices · **Evidence:** [verified] about 52 raw `px` values across 7 files, including layout widths and heights; the page is 1304px wide in a 1280px window because `hero__orbit--two` overflows
- **First move:** convert the layout values (`.shell` width and gutter, hero and contact `min-height`, experience grid columns, `career__meta` `min-width`) to `size()` or tokens; clip the hero orbits (for example `overflow: clip` on the hero or the page) and check 1024px and 1280px. Leave purely decorative geometry for later unless it's trivial.
- **Done when:** no horizontal scroll at 1024px or 1280px, and the remaining raw `px` values are decorative only.
- **Effort:** M · **Suggested timing:** this quarter (bundle with item 5, so the visual tests catch any shift)

### 8. Remove the last local workarounds and story copies ([#29](https://github.com/eddieebeling/eddieebeling/issues/29))
- **Station:** 1 Coverage, 6 Orchestration, 8 Adoption · **Evidence:** [verified] `ContactSection` hand-builds external links that `TextLink` already provides; footer links have their own styling; `SiteHeader`, `Capabilities` and `TextLink` stories hard-code their copy
- **First move:** add the variant the social links need to `TextLink` (or a small `SocialLinks` component) and use it; switch the three stories to `.storybook/portfolio.js`.
- **Done when:** no component writes link markup that `TextLink` or `NavLink` already covers, and no story defines its own site copy.
- **Effort:** S–M · **Suggested timing:** this quarter

### 9. Write the naming rules down and apply them once ([#30](https://github.com/eddieebeling/eddieebeling/issues/30))
- **Station:** 4 Shared language · **Evidence:** [verified] `HeroSection`/`ContactSection` use the `hero`/`contact` blocks; `label` means two different things; story titles mix plural and singular and one sits outside the groups; base tokens carry the `theme` prefix
- **First move:** add rules to AGENTS.md (CSS block = component name in kebab case; story titles are the singular component name under "Design System/" or "Patterns/"; one meaning per prop name), then rename in one PR. Leave the token prefix for a separate decision, since renaming every `--ee-theme-*` base variable touches all styles.
- **Done when:** a sweep of components, story titles and props finds no exceptions to the written rules.
- **Effort:** S–M · **Suggested timing:** this quarter, with item 1 (story titles show up in autodocs)

### 10. Fix the Typography story and add a primitive color tier (optional) ([#31](https://github.com/eddieebeling/eddieebeling/issues/31))
- **Station:** 1 Coverage, 2 Best practices · **Evidence:** [verified] the Typography story uses off-scale values (1.85, 1.55); theme files are one flat semantic layer of raw hex values
- **First move:** rebuild the Typography story from the real tokens and components. A primitive palette (for example `violet-300`, `lime-200`) under the semantic tokens is worth doing only if a third theme or a rebrand is ever planned.
- **Done when:** the Typography story uses only token values.
- **Effort:** S (story) · M (palette) · **Suggested timing:** story with item 1; palette only if needed

## 🔧 Access upgrades (sharper next inspection)

- **Run the agent test (item 1) before the next inspection.** It's the only way Stations 9 and 10 can score above provisional.
- **Get a second reviewer on PRs #20–#22.** The technician who inspected them also wrote them. A Copilot or `/code-review` pass would give the next inspection independent evidence.
- **Write "code is canonical, no design library" into AGENTS.md** (part of item 1), so the next inspection doesn't have to ask.

## 🟢 Keeping the greens green

No station is green yet, but these findings inside yellow stations are worth protecting:

- **Token contrast passes everywhere in both themes.** Add a CI step that fails if any `text-*`, `accent*` or `action` token drops below 4.5:1 on any surface, or `border-control` below 3:1. This was proposed last time and still isn't wired in.
- **Required CI with axe on every story.** Keep the rule that a story may only disable an axe rule with a comment naming the issue that removes it; today there are zero exceptions.
- **Stories render the real components.** Item 8 finishes this; after that, the "no page class in a story" check from #6 could become a one-line CI step.

## Cadence

- Re-inspect (deep, all stations): 2027-03-12, or right after issue #9 closes
- Everyday checks to wire into CI now: visual snapshots (item 5), token contrast (keep-green), PR template checklist (item 2)
- Owner of this work order: Eddie Ebeling · Review: when the Netlify credits renew on 2026-12-20, pick the items for the first deploy bundle; each item is tracked as a GitHub issue (#9, #24–#31), so the tracker stays the source of truth

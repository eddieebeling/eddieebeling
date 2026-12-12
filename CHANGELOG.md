# Changelog

Notable changes to the eddieebeling.com site and its design system. Each merged pull request gets one entry, newest first. The site isn't versioned, so entries are grouped by merge date (Arizona time).

## Unreleased

### Inspection
- `ds-inspection/`: the 2026-12-12 re-inspection (63/100, up from 50; the Station 5 red light is off), with an updated `GARAGE.md` and a new work order (#23).

### Changed
- Tokens: `contrast`, `contrast-surface`, `contrast-surface-hover` and `contrast-foreground` are now `action`, `action-surface`, `action-surface-hover` and `action-foreground` (#7).
- Tokens: fonts and font sizes, which never differ by theme, moved from `tokens/dark.json` and `tokens/light.json` to a new `tokens/base.json`, output once under `:root` in `_tokens-base.scss` (#7).
- Spacing: padding, margin and gaps now use a `space` scale in `tokens/base.json` (`none`, `sm` 4px, `md` 6px, `default` 8px, `lg` 12px, `xl` 16px, `xxl` 24px, `jumbo` 32px, and `section-sm` 48px through `section-xl` 160px) through a new `space()` SCSS helper that fails the build on any other step. About 50 distinct spacing values snapped to the nearest step, ties rounding up (20px became 24px). `size()` now covers only content widths and fixed sizes (#7).
- `Button` padding is now 16px on all four sides, and the gap between its label and icon is 16px (#7).
- Line height, letter spacing and transition duration now come from tokens, and media queries use a `$breakpoint-mobile` SCSS variable instead of `800px`. Near-duplicate values were snapped to a scale of 7 line heights (from 10) and 7 letter spacings (from 12), with one duration (from 2). Line breaks are unchanged at 1280px, 375px and 320px (#7).

### Added
- CI: a GitHub Actions workflow runs the build, `git diff --check`, and Storybook interaction and axe accessibility tests on every pull request (#2).
- Storybook a11y addon, so the Accessibility panel shows axe results for each story (#2).
- Interaction tests: a disabled `Button` can't be clicked, and the Site Header theme toggle switches `aria-pressed` and `data-theme` (#2).

### Fixed
- The header wordmark link's accessible name now matches its visible text (WCAG 2.5.3, Label in Name). The decorative "EE" mark is hidden from screen readers, and the unused `brand.homeLabel` content was removed (#2).

## 2026-12-11

### Added
- `CHANGELOG.md` (#12).
- `ds-inspection/`: the first design system inspection (2026-12-11, 50/100), with the system profile (`GARAGE.md`), the report and the work order. The findings are tracked as issues #2–#10 (#12).
- `NavLink` component with its own story, used for the primary navigation in `SiteHeader` (#11).

### Fixed
- `Button` resets `border`, `font` and `cursor`, so a native `<button>` matches the link version; the contact-form override was removed (#11).
- Storybook serves `public/` through `staticDirs`, so the portrait loads in stories (#11).

### Changed
- "Claude Design" is now "Claude" in the technologies list (#12).
- `master` is protected by the "Protect master" ruleset. Changes need a pull request and a passing Netlify deploy preview, and force-pushes and deletion are blocked (#10).

## 2026-12-10

### Added
- `Button` and `TextLink` Vue components, with their BEM styles in their SFCs and their own stories (#1).
- `size()` spacing helper extracted to `assets/css/_functions.scss` so component styles can use it (#1).

### Changed
- Pages and stories use `Button` and `TextLink` in place of raw `.button` and `.text-link` markup, and AGENTS.md documents the component conventions (#1).

## Before 2026-12-10

Earlier history (the Storybook setup, the BEM refactor, editable Markdown content and Style Dictionary tokens) is in the git log.

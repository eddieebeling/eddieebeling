# Eddie Ebeling — Portfolio

The personal portfolio of Eddie Ebeling, a senior software engineer and front-end developer focused on thoughtful, accessible digital experiences.

The site presents Eddie’s experience, preferred technologies, design-system work, and a simple Netlify Forms contact flow. It is designed for static deployment on [eddieebeling.com](https://www.eddieebeling.com/).

## Built with

- [Nuxt 3](https://nuxt.com/) and [Vue 3](https://vuejs.org/)
- SCSS with semantic CSS custom properties
- [Style Dictionary](https://styledictionary.com/) for light and dark theme tokens
- [Vite](https://vite.dev/) for development and production tooling
- [Netlify](https://www.netlify.com/) for hosting and form handling

## Run locally

This project requires Node.js 22.22 or newer.

```bash
npm install
npm run dev
```

The development site is available at `http://localhost:3000` by default.

## Storybook

Storybook is integrated with Nuxt and runs on its own development port. Start it with:

```bash
npm run storybook
```

Open `http://localhost:6007/`. The Storybook toolbar includes the site's Light and Dark themes, using the same design tokens and global SCSS as the portfolio. Component stories live alongside components, such as [`components/SiteHeader.stories.js`](./components/SiteHeader.stories.js), and each component has a Docs page with its usage notes, props and stories.

The production build also publishes Storybook at `/storybook/`:

```bash
npm run build-storybook
```

Every story is also a test. After building Storybook, run its interaction tests (`play` functions) and an axe accessibility check on each story:

```bash
npx playwright install chromium   # first run only
npm run test-storybook:ci
```

The same checks run in GitHub Actions (`.github/workflows/ci.yml`) on every pull request.

## Manage site content

Editable portfolio copy lives in [`content/portfolio.md`](./content/portfolio.md). Nuxt Content loads that Markdown document during the build and hydrates the Pinia content store for the site. Storybook stories read the same file through `.storybook/portfolio.js`. Update the Markdown file and run `npm run generate` to verify the static output locally; Netlify uses the same command when deploying.

## Build and preview

Generate the static site locally:

```bash
npm run generate
```

This command builds the light and dark theme tokens, generates the Nuxt static output, copies the result to `dist`, and publishes the static Storybook build to `dist/storybook`.

To preview the generated production output:

```bash
npm run preview
```

## Theme tokens

Design tokens live in JSON and are compiled into CSS custom properties (prefixed `--ee-theme-`) before the Nuxt build:

- `tokens/base.json` — values shared by every theme: fonts, font sizes, line heights, letter spacing, durations and the spacing scale, output once under `:root`
- `tokens/dark.json` — the default dark theme
- `tokens/light.json` — the light theme
- `build.js` — Style Dictionary build configuration
- `assets/css/_tokens-base.scss`, `assets/css/_tokens-dark.scss` and `assets/css/_tokens-light.scss` — generated files

Run `npm run tokens` after changing a token source file. The generated files should not be edited directly. Storybook's **Design System/Theme Tokens** and **Design System/Typography** stories show the live values.

## Netlify deployment

Netlify is configured through `netlify.toml`:

- Build command: `npm run generate`
- Publish directory: `dist`
- Node.js version: 22
- Ignore command: `scripts/netlify-ignore.sh`, which skips a production build when a merge changes only docs (top-level Markdown, `ds-inspection/` or `.github/`). Deploy Previews always build.

The contact form uses Netlify Forms and submits to the site’s `/thank-you` page after a successful submission.

## Project structure

```text
pages/index.vue                  Home page: assembles the section components with the About, Technologies and Experience sections
pages/thank-you.vue              Netlify Forms confirmation page
pages/heirtag/                   Privacy policy and support pages for the Heirtag app
components/                      Vue components, each with its BEM styles and a *.stories.js file beside it
content/portfolio.md             Editable site copy (Nuxt Content)
content/heirtag/                 Heirtag privacy policy and support text
content.config.js                Nuxt Content collections
server/api/                      Endpoints that load the content documents
stores/siteContent.js            Pinia store that provides the site copy to components
stores/theme.js                  Pinia store for the Dark/Light theme, saved to localStorage
assets/css/main.scss             Base styles, layout utilities, the site header layout and the page sections in pages/
assets/css/_functions.scss       space() and size() helpers, the mobile breakpoint and the focus ring
tokens/                          Design token sources (base, dark and light)
build.js                         Style Dictionary token generation
.storybook/                      Storybook configuration, test runner and the portfolio copy helper
scripts/                         Build scripts: copy the static output to dist, clean the Storybook output, Netlify ignore command
public/                          Portrait, favicon and other static files
nuxt.config.js                   Nuxt configuration and site metadata
netlify.toml                     Netlify build and hosting settings
.github/                         CI workflow and pull request template
ds-inspection/                   Design system inspection reports and work orders
```

Coding conventions (components, BEM naming, tokens, spacing, stories and validation) are in [AGENTS.md](./AGENTS.md). Notable changes are in [CHANGELOG.md](./CHANGELOG.md).

## Find me online

- [LinkedIn](https://www.linkedin.com/in/eddieebeling/)
- [GitHub](https://github.com/eddieebeling)
- [CodePen](https://codepen.io/eddieebeling)
- [Instagram](https://www.instagram.com/eddieebeling)
- [Facebook](https://www.facebook.com/eddieebeling)

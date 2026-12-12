// Gives stories the same copy the site uses, read from content/portfolio.md,
// so a copy change there shows up in Storybook too. On the site, Nuxt Content
// loads this document; here Vite imports it as text and we parse its frontmatter.
import { parse } from "yaml";
import { useSiteContentStore } from "~/stores/siteContent";
import source from "../content/portfolio.md?raw";

const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);

if (!frontmatter) {
  throw new Error("content/portfolio.md has no YAML frontmatter block.");
}

export const portfolio = Object.freeze(parse(frontmatter[1]));

// Loads the real site copy into the content store, for stories of components
// that read it from there (call it from a story's setup).
export const usePortfolioContent = () => {
  useSiteContentStore().setContent(portfolio);
};

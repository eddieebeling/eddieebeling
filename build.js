import StyleDictionary from "style-dictionary";

// base holds values that are the same in every theme; each theme file
// holds only the values that differ.
const themes = [
  { name: "base", selector: ":root" },
  { name: "dark", selector: ":root" },
  { name: "light", selector: '[data-theme="light"]' },
];

for (const theme of themes) {
  const styleDictionary = new StyleDictionary({
    source: [`tokens/${theme.name}.json`],
    platforms: {
      scss: {
        transformGroup: "css",
        prefix: "ee",
        buildPath: "assets/css/",
        files: [
          {
            destination: `_tokens-${theme.name}.scss`,
            format: "css/variables",
            options: { selector: theme.selector },
          },
        ],
      },
    },
  });

  await styleDictionary.buildAllPlatforms();
}

console.log("Style Dictionary generated base, light and dark theme tokens.");

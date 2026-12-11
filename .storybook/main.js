export default {
  stories: ["../components/**/*.stories.js"],
  addons: ["@storybook/addon-a11y"],
  staticDirs: ["../public"],
  framework: {
    name: "@storybook-vue/nuxt",
    options: {},
  },
  features: {
    changeDetection: false,
    experimentalDocgenServer: true,
  },
  viteFinal: async (config) => {
    const nextConfig = { ...config };

    if (nextConfig.server?.hmr) {
      nextConfig.server = { ...nextConfig.server };
      delete nextConfig.server.hmr;
    }

    if (nextConfig.css?.devSourcemap !== undefined) {
      nextConfig.css = { ...nextConfig.css };
      delete nextConfig.css.devSourcemap;
    }

    delete nextConfig.esbuild;

    if (nextConfig.optimizeDeps) {
      nextConfig.optimizeDeps = { ...nextConfig.optimizeDeps };
      delete nextConfig.optimizeDeps.esbuildOptions;

      if (Array.isArray(nextConfig.optimizeDeps.include)) {
        nextConfig.optimizeDeps.include = nextConfig.optimizeDeps.include.filter(
          (dependency) =>
            dependency !== "storybook > @storybook/core > jsdoc-type-pratt-parser" &&
            dependency !== "react-dom/client",
        );
      }
    }

    return nextConfig;
  },
};

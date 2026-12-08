import "../assets/css/main.scss";

export const globalTypes = {
  theme: {
    name: "Theme",
    description: "Global theme for component previews",
    defaultValue: "dark",
    toolbar: {
      icon: "paintbrush",
      items: [
        { value: "dark", title: "Dark" },
        { value: "light", title: "Light" },
      ],
    },
  },
};

export const decorators = [
  (story, context) => {
    if (typeof document !== "undefined") {
      if (context.globals.theme === "light") {
        document.documentElement.dataset.theme = "light";
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    }

    return {
      components: { story },
      template: '<div class="storybook-theme"><story /></div>',
    };
  },
];

export const parameters = {
  layout: "fullscreen",
};

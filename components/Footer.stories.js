const footerTemplate = `
  <footer class="site-footer shell">
    <span>© 2010-2026 Eddie Ebeling</span>
    <a class="site-footer__link" href="#top">Back to top ↑</a>
    <a class="site-footer__link" href="mailto:web@eddieebeling.com">web@eddieebeling.com</a>
  </footer>
`;

export default {
  title: "Patterns/Footer",
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  render: () => ({
    template: footerTemplate,
  }),
};

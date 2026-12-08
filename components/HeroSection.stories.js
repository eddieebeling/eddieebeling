const heroTemplate = `
  <section class="hero shell">
    <div class="hero__copy">
      <p class="eyebrow">
        <span class="eyebrow__dot" />
        Senior software engineer · Scottsdale, AZ
      </p>
      <h1>I build digital experiences that scale <em>beautifully.</em></h1>
      <p class="hero__intro">
        I'm Eddie — a Creative Technologist and Front End Developer specializing in cross-platform and multi-device web development using HTML, CSS, and JavaScript.
      </p>
      <div class="hero__actions">
        <a class="button button--primary" href="#experience">
          See my experience
          <span class="button__icon" aria-hidden="true">↓</span>
        </a>
        <a class="text-link" href="https://github.com/eddieebeling" target="_blank" rel="noreferrer">
          View GitHub
          <span class="text-link__icon" aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="hero__note">
        <span class="hero__line" />
        <span>Currently a Senior Software Engineer at <strong>Dot Foods</strong> · Mount Sterling, IL</span>
      </div>
    </div>

    <div class="hero__visual" aria-label="Portrait of Eddie Ebeling">
      <div class="hero__orbit hero__orbit--one" />
      <div class="hero__orbit hero__orbit--two" />
      <div class="hero__portrait-frame">
        <img src="/eddie-ebeling.jpg" alt="Eddie Ebeling" class="hero__portrait" />
      </div>
      <div class="hero__stamp">
        <span>01</span>
        <span>DISCOVER<br />DESIGN<br />DELIVER</span>
      </div>
      <div class="hero__caption">A little curious.<br />A lot intentional.</div>
    </div>
  </section>
`;

export default {
  title: "Patterns/Hero Section",
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  render: () => ({
    template: heroTemplate,
  }),
};

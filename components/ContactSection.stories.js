import Button from "./Button.vue";

const contactTemplate = `
  <section class="contact shell">
    <div class="contact__glow" />
    <div class="section-label">04 / Let's make something</div>
    <div class="contact__layout">
      <div class="contact__content">
        <p class="eyebrow"><span class="eyebrow__dot" /> Open to thoughtful conversations</p>
        <h2>Let's talk about<br /><em>whatever.</em></h2>
        <p class="contact__copy">Whether you're hiring, building something new, or looking for a thoughtful front-end partner, I'd love to hear what you're working on.</p>
      </div>

      <div class="contact__form-wrap">
        <form class="contact-form" @submit.prevent>
          <div class="contact-form__grid">
            <label class="contact-form__label">
              <span class="contact-form__label-text">Name</span>
              <input class="contact-form__control" type="text" placeholder="Your name" autocomplete="name" />
            </label>
            <label class="contact-form__label">
              <span class="contact-form__label-text">Email</span>
              <input class="contact-form__control" type="email" placeholder="you@example.com" autocomplete="email" />
            </label>
          </div>
          <label class="contact-form__label">
            <span class="contact-form__label-text">What are you working on?</span>
            <select class="contact-form__control" aria-label="What are you working on?">
              <option value="" disabled selected>Select a topic</option>
              <option value="project">A new project</option>
              <option value="systems">Design systems</option>
              <option value="front-end">Front-end development</option>
            </select>
          </label>
          <label class="contact-form__label">
            <span class="contact-form__label-text">Message</span>
            <textarea class="contact-form__control" rows="4" placeholder="A few words to get us started..."></textarea>
          </label>
          <Button class="contact-form__submit" type="submit" icon="↗">Send message</Button>
          <p class="contact-form__note">This is a visual reference story; submissions are disabled.</p>
        </form>
        <div class="contact__aside">
          <span class="contact__aside-label">Elsewhere</span>
          <a class="contact__social-link" href="https://github.com/eddieebeling" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
          <a class="contact__social-link" href="https://www.linkedin.com/in/eddieebeling/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
          <a class="contact__social-link" href="https://codepen.io/eddieebeling" target="_blank" rel="noreferrer">CodePen <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>
        </div>
      </div>
    </div>
  </section>
`;

export default {
  title: "Patterns/Contact Section",
  parameters: {
    layout: "fullscreen",
  },
};

export const Default = {
  render: () => ({
    components: { Button },
    template: contactTemplate,
  }),
};

import Button from "./Button.vue";

const formControlsTemplate = `
  <form class="contact-form" style="width: min(100%, 42rem);" @submit.prevent>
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
      <span class="contact-form__label-text">Project type</span>
      <select class="contact-form__control" aria-label="Project type">
        <option value="" disabled selected>Choose a project type</option>
        <option value="website">Website</option>
        <option value="package">NPM package</option>
        <option value="analytics">Analytics setup</option>
      </select>
    </label>

    <label class="contact-form__label">
      <span class="contact-form__label-text">Message</span>
      <textarea class="contact-form__control" rows="4" placeholder="Tell me about your project"></textarea>
    </label>

    <Button class="contact-form__submit" type="submit" icon="↗">Send message</Button>

    <p class="contact-form__note">This is a visual reference story; submissions are disabled.</p>
  </form>
`;

const formStatesTemplate = `
  <div style="display: grid; gap: 2rem; width: min(100%, 42rem);">
    <label class="contact-form__label">
      <span class="contact-form__label-text">Focused control</span>
      <input class="contact-form__control" type="text" value="Ready to edit" autofocus />
    </label>

    <label class="contact-form__label">
      <span class="contact-form__label-text">Invalid control</span>
      <input class="contact-form__control" type="email" value="not-an-email" aria-invalid="true" aria-describedby="email-error" />
      <span id="email-error" class="contact-form__note" style="margin: 0; color: var(--ee-theme-contrast);">Enter a valid email address.</span>
    </label>

    <label class="contact-form__label">
      <span class="contact-form__label-text">Disabled control</span>
      <input class="contact-form__control" type="text" value="Unavailable" disabled />
    </label>
  </div>
`;

export default {
  title: "Design System/Form Controls",
  parameters: {
    layout: "centered",
  },
};

export const Default = {
  render: () => ({
    components: { Button },
    template: formControlsTemplate,
  }),
};

export const States = {
  render: () => ({
    components: { Button },
    template: formStatesTemplate,
  }),
};

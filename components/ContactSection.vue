<template>
  <section id="contact" class="contact-section shell">
    <div class="contact-section__glow" /><SectionLabel>{{ content.sections.contact.label }}</SectionLabel>
    <div class="contact-section__layout">
      <div class="contact-section__content"><Eyebrow dot>{{ content.contact.eyebrow }}</Eyebrow><h2>{{ content.contact.heading.lead }}<br /><em>{{ content.contact.heading.emphasis }}</em></h2><p class="contact-section__copy">{{ content.contact.description }}</p></div>
      <div class="contact-section__form-wrap">
        <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/thank-you" class="contact-section__form">
          <input type="hidden" name="form-name" value="contact" />
          <p class="sr-only"><label>{{ form.honeypotLabel }} <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
          <div class="contact-section__form-grid"><FormField :label="form.name" type="text" name="name" autocomplete="name" :placeholder="form.namePlaceholder" required /><FormField :label="form.email" type="email" name="email" autocomplete="email" :placeholder="form.emailPlaceholder" required /></div>
          <FormField :label="form.topic" as="select" name="project-type" value=""><option value="" disabled>{{ form.topicPlaceholder }}</option><option v-for="option in form.topicOptions" :key="option.value" :value="option.value">{{ option.label }}</option></FormField>
          <FormField :label="form.message" as="textarea" name="message" rows="4" :placeholder="form.messagePlaceholder" required />
          <Button class="contact-section__form-submit" type="submit" :icon="content.ui.externalLinkIcon">{{ form.submit }}</Button>
          <p class="contact-section__form-note">{{ form.note }}</p>
        </form>
        <div class="contact-section__aside"><span class="contact-section__aside-label">{{ content.contact.socialLabel }}</span><TextLink v-for="link in content.contact.socialLinks" :key="link.label" :href="link.href" :icon="content.ui.externalLinkIcon" variant="accent" external>{{ link.label }}</TextLink></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const form = computed(() => content.value.contact.form);
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.contact-section {
  position: relative;
  overflow: hidden;
  min-height: size(76.25);
  background: var(--ee-theme-surface-raised);
  padding: space(section-md) space(section-md) space(section-md);
  margin-bottom: space(section-lg);

  &::before { content: ""; position: absolute; top: -260px; inset-inline-end: -130px; width: 600px; height: 600px; border: 1px solid var(--ee-theme-contact-ring); border-radius: 50%; box-shadow: 0 0 0 45px var(--ee-theme-contact-ring-soft), 0 0 0 95px var(--ee-theme-contact-ring-faint); }
  &__glow { position: absolute; width: 300px; height: 300px; top: -80px; inset-inline-end: 140px; background: var(--ee-theme-contact-glow); filter: blur(90px); border-radius: 50%; }
  > .section-label, &__layout { position: relative; z-index: 1; }
  &__layout { display: grid; grid-template-columns: 1fr .95fr; gap: space(section-lg); align-items: start; margin-top: space(section-md); }
  &__content { margin-top: 0; }
  &__content .eyebrow { color: var(--ee-theme-text-secondary); }
  &__content h2 { margin: space(xxl) 0 space(jumbo); font-size: var(--ee-theme-font-size-display-contact); }
  &__content h2 em { color: var(--ee-theme-action); }
  &__copy { max-width: size(42.5); color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-supporting); line-height: var(--ee-theme-line-height-loose); }
  &__form-wrap { min-width: 0; }
  &__aside { display: flex; flex-wrap: wrap; align-items: center; gap: space(lg) space(xl); margin-top: space(jumbo); font-size: var(--ee-theme-font-size-meta); }
  &__aside-label { margin-inline-end: space(sm); color: var(--ee-theme-text-secondary); text-transform: uppercase; letter-spacing: var(--ee-theme-letter-spacing-widest); font-size: var(--ee-theme-font-size-label); }

  &__form { display: flex; flex-direction: column; gap: space(xxl); }
  &__form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: space(xl); }
  &__form-submit { align-self: flex-start; }
  &__form-note { margin: calc(-1 * space(default)) 0 0; color: var(--ee-theme-text-note); font-size: var(--ee-theme-font-size-label); line-height: var(--ee-theme-line-height-relaxed); }

  @media (max-width: $breakpoint-mobile) {
    padding: space(section-sm) space(jumbo) space(section-sm);
    min-height: 0;
    margin-bottom: space(section-md);

    &__layout { display: block; margin-top: space(section-md); }
    &__content { margin-bottom: space(section-sm); }
    &__aside { margin-top: space(jumbo); }
    &__form-grid { grid-template-columns: 1fr; gap: space(xxl); }
  }
}
</style>

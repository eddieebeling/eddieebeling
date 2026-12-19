<template>
  <section class="hero-section shell">
    <div class="hero-section__copy">
      <Eyebrow dot>{{ content.hero.eyebrow }}</Eyebrow>
      <h1>{{ content.hero.heading.lead }} <em>{{ content.hero.heading.emphasis }}</em></h1>
      <p class="hero-section__intro">{{ content.hero.intro }}</p>
      <div class="hero-section__actions"><Button href="#experience" :icon="content.ui.downArrowIcon">{{ content.hero.actions.experience }}</Button><TextLink :href="siteContent.socialLinks.github.href" :icon="content.ui.externalLinkIcon" external>{{ content.hero.actions.github }}</TextLink></div>
      <div class="hero-section__note"><span class="hero-section__line" /><span>{{ content.hero.note.prefix }} <strong>{{ content.hero.note.company }}</strong> · {{ content.hero.note.location }}</span></div>
    </div>
    <div class="hero-section__visual">
      <div class="hero-section__orbit hero-section__orbit--one" /><div class="hero-section__orbit hero-section__orbit--two" />
      <div class="hero-section__portrait-frame"><img src="/eddie-ebeling.jpg" :alt="content.hero.visual.imageAlt" class="hero-section__portrait" /></div>
      <div class="hero-section__stamp"><span>{{ content.hero.visual.stampNumber }}</span><span>{{ content.hero.visual.stampWords[0] }}<br />{{ content.hero.visual.stampWords[1] }}<br />{{ content.hero.visual.stampWords[2] }}</span></div>
      <div class="hero-section__caption">{{ content.hero.visual.caption[0] }}<br />{{ content.hero.visual.caption[1] }}</div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.hero-section {
  min-height: size(87.5);
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: space(section-md);
  padding: space(section-md) 0 space(section-lg);

  &__copy { padding-bottom: space(lg); }
  &__intro { max-width: size(57.5); margin-bottom: space(jumbo); color: var(--ee-theme-text-secondary); line-height: var(--ee-theme-line-height-loose); font-size: var(--ee-theme-font-size-body); }
  &__actions { display: flex; align-items: center; gap: space(jumbo); }
  &__note { display: flex; align-items: center; gap: space(xl); margin-top: space(section-lg); color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta); }
  &__note strong { color: var(--ee-theme-text-primary); font-weight: 400; }
  &__line { width: 38px; height: 1px; background: var(--ee-theme-accent); }
  &__visual { min-height: size(67.5); position: relative; display: grid; place-items: center; }
  &__portrait-frame { width: min(82%, size(53.125)); aspect-ratio: 4 / 5; position: relative; overflow: hidden; background: var(--ee-theme-surface-visual); box-shadow: 22px 30px 0 var(--ee-theme-visual-shadow), 0 0 100px var(--ee-theme-visual-glow); transform: rotate(3deg); }
  &__portrait { width: 100%; height: 100%; object-fit: cover; object-position: center top; filter: saturate(1.1) contrast(1.02); }
  &__portrait-frame::after { content: ""; position: absolute; inset: 0; background: linear-gradient(155deg, var(--ee-theme-visual-overlay), transparent 50%, var(--ee-theme-visual-scrim)); pointer-events: none; }
  &__orbit { position: absolute; border: 1px solid var(--ee-theme-visual-orbit); border-radius: 50%; transform: rotate(-26deg); pointer-events: none; }
  &__orbit--one { width: 107%; height: 65%; top: 17%; inset-inline-start: -7%; }
  &__orbit--two { width: 125%; height: 53%; top: 25%; inset-inline-start: -15%; border-color: var(--ee-theme-visual-orbit-alt); transform: rotate(36deg); }
  &__stamp { position: absolute; inset-inline-start: 0; top: 24%; display: flex; gap: space(lg); align-items: center; color: var(--ee-theme-action); font-size: var(--ee-theme-font-size-label); line-height: var(--ee-theme-line-height-snug); letter-spacing: var(--ee-theme-letter-spacing-widest); }
  &__stamp span:first-child { display: grid; place-items: center; width: size(3.875); height: size(3.875); border: 1px solid var(--ee-theme-action); border-radius: 50%; font-family: var(--ee-theme-font-display); font-size: var(--ee-theme-font-size-meta); letter-spacing: var(--ee-theme-letter-spacing-none); }
  &__caption { position: absolute; inset-inline-end: 1%; bottom: 9%; color: var(--ee-theme-accent-emphasis); font-family: var(--ee-theme-font-display); font-size: var(--ee-theme-font-size-emphasis); line-height: var(--ee-theme-line-height-tight); font-style: italic; transform: rotate(-8deg); }

  @media (max-width: $breakpoint-mobile) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: space(section-md) 0 space(section-lg);
    gap: space(section-md);

    &__intro { max-width: size(63.75); }
    &__note { margin-top: space(section-sm); }
    &__visual { min-height: size(56.25); }
    &__portrait-frame { width: min(80vw, size(45)); }
    &__orbit--one { width: 90%; height: 50%; top: 20%; inset-inline-start: 5%; transform: rotate(-8deg); }
    &__orbit--two { width: 88%; height: 42%; top: 29%; inset-inline-start: 6%; transform: rotate(12deg); }
    &__stamp { inset-inline-start: 2%; top: 18%; }
    &__caption { inset-inline-end: 3%; bottom: 5%; }
  }
}
</style>

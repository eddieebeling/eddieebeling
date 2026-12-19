<template>
  <article class="experience-item">
    <span class="experience-item__years">{{ years }}</span>
    <div class="experience-item__main">
      <h3 class="experience-item__role">{{ role }}</h3>
      <p class="experience-item__detail">{{ detail }}</p>
    </div>
    <span class="experience-item__company">{{ company }}</span>
  </article>
</template>

<script setup>
defineProps({
  years: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  detail: {
    type: String,
    default: "",
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.experience-item {
  display: grid;
  grid-template-columns: minmax(min-content, size(15.625)) 1fr minmax(min-content, size(28.75));
  gap: space(jumbo);
  align-items: start;
  padding: space(xxl) 0;
  border-bottom: 1px solid var(--ee-theme-border-subtle);
  transition: padding-inline-start var(--ee-theme-duration-base) ease;

  &:hover { padding-inline-start: space(xl); }
  &__years, &__company { color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-meta); letter-spacing: var(--ee-theme-letter-spacing-wide); }
  &__company { justify-self: end; color: var(--ee-theme-text-primary); text-align: end; }
  &__role { margin: 0 0 space(default); font-size: var(--ee-theme-font-size-emphasis); font-weight: 400; letter-spacing: var(--ee-theme-letter-spacing-tight); }
  &__detail { max-width: size(58.75); margin: 0; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta); line-height: var(--ee-theme-line-height-relaxed); }

  @media (max-width: $breakpoint-mobile) {
    grid-template-columns: minmax(min-content, size(10.25)) 1fr;
    gap: space(xl);

    &:hover { padding-inline-start: 0; }
    &__company { grid-column: 2; justify-self: start; grid-row: 1; color: var(--ee-theme-accent-emphasis); text-align: start; }
    &__main { grid-column: 2; grid-row: 2; padding-top: space(default); }
    &__years { grid-column: 1; grid-row: 1 / span 2; }
  }
}
</style>

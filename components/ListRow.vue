<template>
  <article class="list-row" :class="{ 'list-row--indent-on-hover': indentOnHover, 'list-row--no-end': !end && !$slots.end }">
    <span class="list-row__meta">{{ meta }}</span>
    <div class="list-row__main">
      <h3 class="list-row__title">{{ title }}</h3>
      <p v-if="detail" class="list-row__detail">{{ detail }}</p>
    </div>
    <span v-if="end || $slots.end" class="list-row__end"><slot name="end">{{ end }}</slot></span>
  </article>
</template>

<script setup>
defineProps({
  // Short text in the first column, such as years.
  meta: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  detail: {
    type: String,
    default: "",
  },
  // Short text in the last column, such as a company. For a link or other
  // markup, use the end slot instead.
  end: {
    type: String,
    default: "",
  },
  // Shifts the row in on hover, for rows that are read rather than clicked.
  indentOnHover: {
    type: Boolean,
    default: false,
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.list-row {
  display: grid;
  grid-template-columns: minmax(min-content, size(15.625)) 1fr minmax(min-content, size(28.75));
  gap: space(jumbo);
  align-items: start;
  padding: space(xxl) 0;
  border-bottom: 1px solid var(--ee-theme-border-subtle);

  &--indent-on-hover {
    transition: padding-inline-start var(--ee-theme-duration-base) ease;

    &:hover { padding-inline-start: space(xl); }
  }

  &__meta, &__end { color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-meta); letter-spacing: var(--ee-theme-letter-spacing-wide); }
  &__end { justify-self: end; color: var(--ee-theme-text-primary); text-align: end; }
  &__title { margin: 0 0 space(default); font-size: var(--ee-theme-font-size-emphasis); font-weight: 400; letter-spacing: var(--ee-theme-letter-spacing-tight); }
  &__detail { max-width: size(58.75); margin: 0; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-meta); line-height: var(--ee-theme-line-height-relaxed); }

  @media (max-width: $breakpoint-mobile) {
    grid-template-columns: minmax(min-content, size(10.25)) 1fr;
    gap: space(xl);

    &--indent-on-hover:hover { padding-inline-start: 0; }
    &__end { grid-column: 2; justify-self: start; grid-row: 1; color: var(--ee-theme-accent-emphasis); text-align: start; }
    &__main { grid-column: 2; grid-row: 2; padding-top: space(default); }
    &__meta { grid-column: 1; grid-row: 1 / span 2; }
    &--no-end &__main { grid-row: 1 / span 2; padding-top: 0; }
  }
}
</style>

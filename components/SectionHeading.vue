<template>
  <div class="section-heading" :class="[`section-heading--${layout}`, `section-heading--align-${align}`]">
    <SectionLabel>{{ label }}</SectionLabel>
    <div class="section-heading__row">
      <h2 class="section-heading__title"><slot /></h2>
      <p v-if="intro" class="section-heading__intro">{{ intro }}</p>
      <slot name="aside" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  // The section's numbered label, such as "02 / Technologies".
  label: {
    type: String,
    required: true,
  },
  // A short paragraph beside the heading. For anything else, use the aside slot.
  intro: {
    type: String,
    default: "",
  },
  // split: two grid columns, heading and aside. spread: heading at the start,
  // aside pushed to the end.
  layout: {
    type: String,
    default: "split",
    validator: (value) => ["split", "spread"].includes(value),
  },
  // Where the heading and aside line up: their bottoms (end) or tops (start).
  align: {
    type: String,
    default: "end",
    validator: (value) => ["start", "end"].includes(value),
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.section-heading {
  &__row { margin: space(section-sm) 0 space(section-sm); }
  &__title { max-width: size(70); margin: 0; }
  &__intro { max-width: size(45); margin: 0; color: var(--ee-theme-text-secondary); font-size: var(--ee-theme-font-size-supporting); line-height: var(--ee-theme-line-height-loose); }

  &--split &__row { display: grid; grid-template-columns: 1.1fr .9fr; gap: space(section-xl); }
  &--spread &__row { display: flex; justify-content: space-between; gap: space(section-sm); }
  &--align-start &__row { align-items: start; }
  &--align-end &__row { align-items: end; }

  @media (max-width: $breakpoint-mobile) {
    // Kept on the single-class selector so a section's margin overrides win.
    &__row { margin: space(jumbo) 0 space(jumbo); }

    &--split &__row,
    &--spread &__row { display: grid; grid-template-columns: 1fr; gap: space(jumbo); }
  }
}
</style>

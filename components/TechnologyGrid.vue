<template>
  <ul class="technology-grid" :aria-label="ariaLabel">
    <li v-for="(item, index) in items" :key="item" class="technology-grid__item"><small class="technology-grid__index">{{ String(index + 1).padStart(2, "0") }}</small>{{ item }}</li>
  </ul>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
  ariaLabel: {
    type: String,
    required: true,
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.technology-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--ee-theme-border-subtle);
  border-inline-start: 1px solid var(--ee-theme-border-subtle);

  &__item { display: flex; flex-direction: column; gap: space(xxl); min-height: size(12.5); padding: space(xxl); border-inline-end: 1px solid var(--ee-theme-border-subtle); border-bottom: 1px solid var(--ee-theme-border-subtle); color: var(--ee-theme-text-primary); font-size: var(--ee-theme-font-size-emphasis); }
  &__index { color: var(--ee-theme-accent-emphasis); font-size: var(--ee-theme-font-size-label); letter-spacing: var(--ee-theme-letter-spacing-wider); }

  @media (max-width: $breakpoint-mobile) {
    grid-template-columns: repeat(2, 1fr);

    &__item { min-height: size(10); padding: space(xl); }
  }
}
</style>

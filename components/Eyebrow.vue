<template>
  <p class="eyebrow"><span v-if="dot" class="eyebrow__dot" aria-hidden="true" /> <slot /></p>
</template>

<script setup>
defineProps({
  dot: {
    type: Boolean,
    default: false,
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.eyebrow {
  display: flex;
  align-items: center;
  gap: space(lg);
  text-transform: uppercase;
  letter-spacing: var(--ee-theme-letter-spacing-widest);
  font-size: var(--ee-theme-font-size-label);
  font-weight: 700;
  color: var(--ee-theme-text-secondary);

  &__dot { display: inline-block; width: 6px; height: 6px; background: var(--ee-theme-action); border-radius: 50%; box-shadow: 0 0 14px var(--ee-theme-action); }
}
</style>

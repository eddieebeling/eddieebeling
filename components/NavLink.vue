<template>
  <a class="nav-link" :href="href"><slot /></a>
</template>

<script setup>
defineProps({
  href: {
    type: String,
    required: true,
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.nav-link {
  color: var(--ee-theme-text-secondary);
  font-size: var(--ee-theme-font-size-navigation);
  transition: color .2s ease;

  &:hover, &:focus-visible { color: var(--ee-theme-contrast); }
  &:focus-visible { @include focus-ring; }
}
</style>

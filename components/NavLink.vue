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
.nav-link {
  color: var(--ee-theme-text-secondary);
  font-size: var(--ee-theme-font-size-navigation);
  transition: color .2s ease;

  &:hover { color: var(--ee-theme-contrast); }
}
</style>

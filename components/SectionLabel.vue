<template>
  <component :is="as" class="section-label"><slot /></component>
</template>

<script setup>
defineProps({
  as: {
    type: String,
    default: "div",
    validator: (value) => ["div", "p", "span"].includes(value),
  },
});
</script>

<style lang="scss">
.section-label { color: var(--ee-theme-accent-emphasis); text-transform: uppercase; letter-spacing: var(--ee-theme-letter-spacing-widest); font-size: var(--ee-theme-font-size-label); font-weight: 700; }
</style>

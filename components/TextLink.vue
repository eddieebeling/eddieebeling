<template>
  <a
    class="text-link"
    :class="variant !== 'default' && `text-link--${variant}`"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noreferrer' : undefined"
  >
    <slot /><span v-if="srContext" class="sr-only">{{ ` ${srContext}` }}</span> <span v-if="icon" class="text-link__icon" aria-hidden="true">{{ icon }}</span><span v-if="external && newTabLabel" class="sr-only">{{ ` ${newTabLabel}` }}</span>
  </a>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const newTabLabel = computed(() => siteContent.data.ui?.newTabLabel);

defineProps({
  href: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "",
  },
  external: {
    type: Boolean,
    default: false,
  },
  // Text only screen readers hear, after the visible text. Use it to tell
  // apart links that share visible text, such as several "View project" links.
  srContext: {
    type: String,
    default: "",
  },
  // default: underlined call to action. plain: no underline, inherits the
  // surrounding color and size. accent: plain, in the accent color.
  variant: {
    type: String,
    default: "default",
    validator: (value) => ["default", "plain", "accent"].includes(value),
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.text-link {
  color: var(--ee-theme-text-primary);
  border-bottom: 1px solid var(--ee-theme-border-link);
  padding-bottom: space(md);
  font-size: var(--ee-theme-font-size-action);
  transition: color var(--ee-theme-duration-base) ease, border-color var(--ee-theme-duration-base) ease;

  &:hover, &:focus-visible { color: var(--ee-theme-action); }
  &:focus-visible { @include focus-ring; }
  &__icon { margin-inline-start: space(default); font-size: var(--ee-theme-font-size-symbol); }

  &--plain, &--accent {
    border-bottom: 0;
    padding-bottom: 0;
    font-size: inherit;

    .text-link__icon { margin-inline-start: 0; font-size: inherit; }
  }

  &--plain { color: inherit; }
  &--accent { color: var(--ee-theme-accent-emphasis); }
}
</style>

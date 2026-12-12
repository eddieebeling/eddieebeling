<template>
  <footer class="site-footer shell"><span>&copy; {{ content.footer.copyrightStartYear }}-{{ currentYear }} {{ content.footer.author }}</span><a class="site-footer__link" href="#top">{{ content.footer.backToTop }} {{ content.ui.upArrowIcon }}</a><a class="site-footer__link" :href="`mailto:${content.footer.email}`">{{ content.footer.email }}</a></footer>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const currentYear = new Date().getFullYear();
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.site-footer {
  display: flex;
  justify-content: space-between;
  padding: 0 0 space(jumbo);
  color: var(--ee-theme-text-footer);
  font-size: var(--ee-theme-font-size-label);
  letter-spacing: var(--ee-theme-letter-spacing-wide);
  text-transform: uppercase;

  &__link { transition: color var(--ee-theme-duration-base) ease, border-color var(--ee-theme-duration-base) ease; }
  &__link:hover, &__link:focus-visible { color: var(--ee-theme-action); }
  &__link:focus-visible { @include focus-ring; }

  @media (max-width: $breakpoint-mobile) {
    flex-wrap: wrap;
    gap: space(xl);
    line-height: var(--ee-theme-line-height-relaxed);
  }
}
</style>

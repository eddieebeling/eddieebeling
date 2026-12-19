<template>
  <footer class="site-footer shell"><span>&copy; {{ content.footer.copyrightStartYear }}-{{ currentYear }} {{ content.footer.author }}</span><TextLink href="#top" :icon="content.ui.upArrowIcon" variant="plain">{{ content.footer.backToTop }}</TextLink><TextLink :href="`mailto:${content.footer.email}`" variant="plain">{{ content.footer.email }}</TextLink></footer>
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

  @media (max-width: $breakpoint-mobile) {
    flex-wrap: wrap;
    gap: space(xl);
    line-height: var(--ee-theme-line-height-relaxed);
  }
}
</style>

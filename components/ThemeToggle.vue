<template>
  <button class="theme-toggle" type="button" :aria-pressed="theme.isLight" :aria-label="theme.isLight ? labels.switchToDark : labels.switchToLight" @click="theme.toggleTheme()"><span class="theme-toggle__icon" aria-hidden="true">{{ theme.isLight ? content.ui.darkThemeIcon : content.ui.lightThemeIcon }}</span><span>{{ theme.isLight ? labels.dark : labels.light }}</span></button>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";
import { useThemeStore } from "~/stores/theme";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const labels = computed(() => content.value.navigation.theme);
const theme = useThemeStore();

onMounted(() => {
  theme.restoreTheme();
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: space(default);
  padding: space(md) space(lg);
  border: 1px solid var(--ee-theme-border-subtle);
  background: transparent;
  color: var(--ee-theme-text-secondary);
  font: inherit;
  font-size: var(--ee-theme-font-size-navigation);
  cursor: pointer;
  transition: color var(--ee-theme-duration-base) ease, border-color var(--ee-theme-duration-base) ease;

  &:hover, &:focus-visible { border-color: var(--ee-theme-action); color: var(--ee-theme-action); }
  &:focus-visible { @include focus-ring; }
  &__icon { font-size: var(--ee-theme-font-size-symbol); line-height: var(--ee-theme-line-height-none); }
}
</style>

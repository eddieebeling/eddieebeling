<template>
  <div class="theme-toggle" role="group" :aria-label="labels.label">
    <button v-for="option in options" :key="option.id" class="theme-toggle__option" type="button" :aria-pressed="theme.current === option.id" @click="theme.setTheme(option.id)"><span class="theme-toggle__icon" aria-hidden="true">{{ option.icon }}</span><span>{{ option.label }}</span></button>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";
import { useThemeStore } from "~/stores/theme";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const labels = computed(() => content.value.navigation.theme);
const options = computed(() => [
  { id: "dark", label: labels.value.dark, icon: content.value.ui.darkThemeIcon },
  { id: "light", label: labels.value.light, icon: content.value.ui.lightThemeIcon },
]);
const theme = useThemeStore();

onMounted(() => {
  theme.restoreTheme();
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.theme-toggle {
  display: inline-flex;
  border: 1px solid var(--ee-theme-border-subtle);

  &__option {
    display: inline-flex;
    align-items: center;
    gap: space(default);
    padding: space(md) space(lg);
    border: 1px solid transparent;
    margin: -1px;
    background: transparent;
    color: var(--ee-theme-text-secondary);
    font: inherit;
    font-size: var(--ee-theme-font-size-navigation);
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--ee-theme-duration-base) ease, border-color var(--ee-theme-duration-base) ease;

    &:hover, &:focus-visible { color: var(--ee-theme-action); }
    &:focus-visible { @include focus-ring; }
    &[aria-pressed="true"] { border-color: var(--ee-theme-action); color: var(--ee-theme-action); }

    @media (max-width: $breakpoint-mobile) { padding: space(md) space(default); }
  }

  &__icon { font-size: var(--ee-theme-font-size-symbol); line-height: var(--ee-theme-line-height-none); }
}
</style>

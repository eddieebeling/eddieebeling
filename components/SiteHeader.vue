<template>
  <header>
    <nav class="site-header shell" :aria-label="content.navigation.ariaLabel">
      <a class="site-header__wordmark" :href="isHome ? '#top' : '/'"><span class="site-header__mark" aria-hidden="true">{{ content.brand.mark }}</span><span>{{ content.brand.name }}</span></a>
      <div class="site-header__links"><NavLink v-for="link in content.navigation.links" :key="link.id" :href="sectionHref(link.id)">{{ link.label }}</NavLink></div>
      <div class="site-header__actions">
        <button class="site-header__theme-toggle" type="button" :aria-pressed="theme.isLight" :aria-label="theme.isLight ? content.navigation.theme.switchToDark : content.navigation.theme.switchToLight" @click="theme.toggleTheme()"><span class="site-header__theme-icon" aria-hidden="true">{{ theme.isLight ? content.ui.darkThemeIcon : content.ui.lightThemeIcon }}</span><span>{{ theme.isLight ? content.navigation.theme.dark : content.navigation.theme.light }}</span></button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";
import { useThemeStore } from "~/stores/theme";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const theme = useThemeStore();
const route = useRoute();
const isHome = computed(() => route.path === "/");

const sectionHref = (section) => (isHome.value ? `#${section}` : `/#${section}`);

onMounted(() => {
  theme.restoreTheme();
});
</script>

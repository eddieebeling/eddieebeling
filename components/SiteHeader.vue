<template>
  <header>
    <nav class="site-header shell" :aria-label="content.navigation.ariaLabel">
      <a class="site-header__wordmark" :href="isHome ? '#top' : '/'"><span class="site-header__mark" aria-hidden="true">{{ content.brand.mark }}</span><span>{{ content.brand.name }}</span></a>
      <div class="site-header__links"><NavLink v-for="link in content.navigation.links" :key="link.id" :href="sectionHref(link.id)">{{ link.label }}</NavLink></div>
      <div class="site-header__actions">
        <ThemeToggle />
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const route = useRoute();
const isHome = computed(() => route.path === "/");

const sectionHref = (section) => (isHome.value ? `#${section}` : `/#${section}`);
</script>

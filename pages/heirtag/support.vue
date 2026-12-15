<template>
  <div class="legal">
    <SiteHeader />
    <main class="legal__content shell">
      <Eyebrow dot>{{ page.eyebrow }}</Eyebrow>
      <h1>{{ page.heading.lead }} <em>{{ page.heading.emphasis }}</em></h1>
      <ContentRenderer class="legal__body" :value="page" />
    </main>
  </div>
</template>

<script setup>
import { computed } from "vue";

const { data } = await useAsyncData("heirtag-support", () => $fetch("/api/heirtag/support"));

if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: "Page not found." });
}

const page = computed(() => ({ ...data.value, ...data.value.meta }));

useHead(() => ({
  title: page.value.title,
  meta: [{ name: "description", content: page.value.description }],
}));
</script>

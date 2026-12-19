<template>
  <div id="top">
    <SiteHeader />

    <main>
      <HeroSection />

      <Capabilities />

      <section id="about" class="about shell">
        <SectionHeading :label="content.sections.about.label" align="start">
          {{ content.about.heading }}
          <template #aside><div class="about__copy"><p v-for="paragraph in content.about.paragraphs" :key="paragraph">{{ paragraph }}</p><TextLink :href="siteContent.socialLinks.linkedin.href" :icon="content.ui.externalLinkIcon" external>{{ content.about.linkedInLabel }}</TextLink></div></template>
        </SectionHeading>
      </section>

      <section id="technologies" class="technologies shell">
        <SectionHeading :label="content.sections.technologies.label" :intro="content.technologies.description">{{ content.technologies.heading.lead }} <span>{{ content.technologies.heading.emphasis }}</span> {{ content.technologies.heading.tail }}</SectionHeading>
        <TechnologyGrid :items="content.technologies.items" :aria-label="content.technologies.ariaLabel" />
      </section>

      <section id="experience" class="career shell">
        <SectionHeading :label="content.sections.experience.label" layout="spread">
          {{ content.experience.heading.lead }}<span>{{ content.experience.heading.emphasis }}</span>
          <template #aside><div class="career__meta"><strong>{{ content.experience.meta.role }}</strong><span>{{ content.experience.meta.status }}<br />{{ content.experience.meta.location }}</span></div></template>
        </SectionHeading>
        <div class="career__list"><ExperienceItem v-for="item in content.experience.roles" :key="`${item.company}-${item.years}`" :years="item.years" :role="item.role" :company="item.company" :detail="item.detail" /></div>
        <div class="career__footer"><span>{{ content.experience.footerLabel }}</span><TextLink :href="siteContent.socialLinks.linkedin.href" :icon="content.ui.externalLinkIcon" external>{{ content.experience.linkedInLabel }}</TextLink></div>
      </section>

      <ContactSection />
    </main>

    <SiteFooter />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);

useHead(() => ({
  meta: [
    { property: "og:title", content: content.value.metadata.title },
    { property: "og:description", content: content.value.metadata.openGraphDescription },
    { property: "og:type", content: content.value.metadata.openGraphType },
  ],
}));
</script>

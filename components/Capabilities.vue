<template>
  <div class="capabilities" :class="{ 'capabilities--paused': paused }">
    <div class="capabilities__track">
      <ul class="capabilities__list" :aria-label="content.capabilitiesLabel"><li v-for="capability in content.capabilities" :key="capability" class="capabilities__item"><span class="capabilities__marker" aria-hidden="true" />{{ capability }}</li></ul>
      <ul class="capabilities__list capabilities__list--clone" aria-hidden="true"><li v-for="capability in content.capabilities" :key="capability" class="capabilities__item"><span class="capabilities__marker" />{{ capability }}</li></ul>
    </div>
    <div class="capabilities__controls">
      <button class="capabilities__toggle" type="button" :aria-label="paused ? content.capabilitiesControls.play : content.capabilitiesControls.pause" @click="paused = !paused"><span class="capabilities__icon" :class="paused ? 'capabilities__icon--play' : 'capabilities__icon--pause'" aria-hidden="true" /></button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useSiteContentStore } from "~/stores/siteContent";

const siteContent = useSiteContentStore();
const content = computed(() => siteContent.data);
const paused = ref(false);
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.capabilities {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--ee-theme-border-subtle);
  border-bottom: 1px solid var(--ee-theme-border-subtle);
  background: var(--ee-theme-surface-strip);
  padding: size(2.25) size(0);

  &__track { display: flex; width: max-content; animation: capabilities-scroll 36s linear infinite; }
  &:hover &__track, &--paused &__track { animation-play-state: paused; }
  &__list { display: flex; margin: size(0); padding: size(0); list-style: none; }
  &__item { display: flex; align-items: center; gap: size(3.5); padding-inline-end: size(3.5); color: var(--ee-theme-text-on-strip); font-size: var(--ee-theme-font-size-meta); letter-spacing: var(--ee-theme-letter-spacing-wider); text-transform: uppercase; white-space: nowrap; }
  &__marker { width: 5px; height: 5px; border-radius: 50%; background: var(--ee-theme-accent-emphasis); }

  &__controls {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    display: flex;
    align-items: center;
    padding-inline: size(2);
    background: var(--ee-theme-surface-strip);
  }

  &__toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: size(4);
    height: size(4);
    padding: size(0);
    border: 1px solid var(--ee-theme-text-on-strip);
    background: transparent;
    color: var(--ee-theme-text-on-strip);
    cursor: pointer;
    transition: color var(--ee-theme-duration-base) ease, border-color var(--ee-theme-duration-base) ease;

    &:hover, &:focus-visible { border-color: var(--ee-theme-action); color: var(--ee-theme-action); }
    &:focus-visible { @include focus-ring; }
  }

  &__icon {
    display: block;

    &--pause { width: 10px; height: 12px; border-inline: 3px solid currentColor; }
    &--play { width: 0; height: 0; margin-inline-start: 2px; border-block: 6px solid transparent; border-inline-start: 10px solid currentColor; }
  }

  @media (prefers-reduced-motion: reduce) {
    padding-inline: size(3);

    &__track { width: auto; animation: none; }
    &__list { flex-wrap: wrap; justify-content: center; row-gap: size(1.5); }
    &__list--clone, &__controls { display: none; }
    &__toggle { transition: none; }
  }
}

@keyframes capabilities-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
</style>

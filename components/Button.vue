<template>
  <component
    :is="href ? 'a' : 'button'"
    :class="['button', `button--${variant}`]"
    :href="href || undefined"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled || undefined"
    :aria-disabled="href && disabled ? 'true' : undefined"
    :tabindex="href && disabled ? -1 : undefined"
  >
    <slot />
    <span v-if="icon" class="button__icon" aria-hidden="true">{{ icon }}</span>
  </component>
</template>

<script setup>
defineProps({
  href: {
    type: String,
    default: "",
  },
  type: {
    type: String,
    default: "button",
    validator: (value) => ["button", "submit", "reset"].includes(value),
  },
  variant: {
    type: String,
    default: "primary",
    validator: (value) => ["primary"].includes(value),
  },
  icon: {
    type: String,
    default: "",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.button {
  display: inline-flex;
  align-items: center;
  gap: size(2.5);
  padding: size(1.875) size(2.25) size(1.875) size(2.5);
  border: 0;
  font: inherit;
  font-size: var(--ee-theme-font-size-action);
  letter-spacing: .08em;
  text-transform: uppercase;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease, background .2s ease, color .2s ease;

  &:hover:not(:disabled, [aria-disabled="true"]) { transform: translateY(-2px); }
  &:focus-visible { @include focus-ring; }
  &:disabled, &[aria-disabled="true"] { cursor: not-allowed; opacity: .45; }
  &[aria-disabled="true"] { pointer-events: none; }
  &__icon { font-size: var(--ee-theme-font-size-symbol); line-height: 0; }

  &--primary {
    background: var(--ee-theme-contrast-surface);
    color: var(--ee-theme-contrast-foreground);

    &:hover:not(:disabled, [aria-disabled="true"]) { background: var(--ee-theme-contrast-surface-hover); }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>

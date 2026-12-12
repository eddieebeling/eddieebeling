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
  letter-spacing: var(--ee-theme-letter-spacing-wide);
  text-transform: uppercase;
  font-weight: 700;
  cursor: pointer;
  transition: transform var(--ee-theme-duration-base) ease, background var(--ee-theme-duration-base) ease, color var(--ee-theme-duration-base) ease;

  &:hover:not(:disabled, [aria-disabled="true"]) { transform: translateY(-2px); }
  &:focus-visible { @include focus-ring; }
  &:disabled, &[aria-disabled="true"] { cursor: not-allowed; opacity: .45; }
  &[aria-disabled="true"] { pointer-events: none; }
  &__icon { font-size: var(--ee-theme-font-size-symbol); line-height: var(--ee-theme-line-height-none); }

  &--primary {
    background: var(--ee-theme-action-surface);
    color: var(--ee-theme-action-foreground);

    &:hover:not(:disabled, [aria-disabled="true"]) { background: var(--ee-theme-action-surface-hover); }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>

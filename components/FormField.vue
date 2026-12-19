<template>
  <div class="form-field">
    <label class="form-field__label" :for="id">{{ label }}</label>
    <select v-if="as === 'select'" v-bind="controlAttrs" class="form-field__control form-field__control--select"><slot /></select>
    <textarea v-else-if="as === 'textarea'" v-bind="controlAttrs" class="form-field__control form-field__control--textarea" />
    <input v-else v-bind="controlAttrs" class="form-field__control" />
    <span v-if="error" :id="errorId" class="form-field__error">{{ error }}</span>
  </div>
</template>

<script setup>
import { computed, useAttrs, useId } from "vue";

// Attributes such as name, type, placeholder and required go to the control,
// not the wrapper.
defineOptions({ inheritAttrs: false });

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  as: {
    type: String,
    default: "input",
    validator: (value) => ["input", "select", "textarea"].includes(value),
  },
  error: {
    type: String,
    default: "",
  },
});

const attrs = useAttrs();
const id = useId();
const errorId = `${id}-error`;

const controlAttrs = computed(() => ({
  ...attrs,
  id,
  "aria-invalid": props.error ? "true" : undefined,
  "aria-describedby": props.error ? errorId : undefined,
}));
</script>

<style lang="scss">
@use "~/assets/css/functions" as *;

.form-field {
  display: flex;
  flex-direction: column;
  gap: space(default);

  &__label { color: var(--ee-theme-text-label); font-size: var(--ee-theme-font-size-label); letter-spacing: var(--ee-theme-letter-spacing-wider); text-transform: uppercase; }
  &__control { width: 100%; border: 0; border-bottom: 1px solid var(--ee-theme-border-control); border-radius: 0; outline: none; background: transparent; color: var(--ee-theme-text-primary); padding: space(default) 0 space(lg); font: inherit; font-size: var(--ee-theme-font-size-supporting); transition: border-color var(--ee-theme-duration-base) ease, box-shadow var(--ee-theme-duration-base) ease; }
  &__control::placeholder { color: var(--ee-theme-text-placeholder); }
  &__control:focus, &__control[aria-invalid="true"] { border-color: var(--ee-theme-action); box-shadow: 0 1px 0 var(--ee-theme-action); }
  &__control--select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, var(--ee-theme-accent-emphasis) 50%), linear-gradient(135deg, var(--ee-theme-accent-emphasis) 50%, transparent 50%); background-position: calc(100% - 8px) 13px, calc(100% - 3px) 13px; background-size: 5px 5px, 5px 5px; background-repeat: no-repeat; }
  &__control--select option { background: var(--ee-theme-surface-raised); color: var(--ee-theme-text-primary); }
  &__control--textarea { resize: vertical; min-height: size(11); }
  &__error { color: var(--ee-theme-action); font-size: var(--ee-theme-font-size-label); line-height: var(--ee-theme-line-height-relaxed); }
}
</style>

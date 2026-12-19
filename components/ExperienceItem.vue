<template>
  <ListRow :meta="years" :title="role" :detail="detail" :end="company" indent-on-hover />
</template>

<script setup>
// One role in the Experience list: a ListRow with the years, role, detail and
// company. It keeps the role-shaped props the page and content use.
defineProps({
  years: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  detail: {
    type: String,
    default: "",
  },
});
</script>

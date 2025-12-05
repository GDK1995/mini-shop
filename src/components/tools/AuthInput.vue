<script setup lang="ts">
const props = defineProps<{
  type: string,
  ids: string,
  title: string
}>()
</script>

<template>
  <div class="form_fields">
    <label class="form_label form_label_active" :for="ids">{{title}}</label>
    <input :type="type" class="form_input" :id="ids">
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  title: string
}>()
</script>

<template>
  <router-link :to="{ name: 'home' }" type="submit" class="confirm_bttn">
    {{ title }}
  </router-link>
</template>
<script setup lang="ts">
const { title, routeName } = defineProps<{
  title: string,
  routeName: string
}>()
</script>

<template>
  <router-link type="submit" :to="{ name: routeName }" class="log_bttn">{{ title }}</router-link>
</template>
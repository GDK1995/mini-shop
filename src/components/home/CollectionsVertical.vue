<script setup lang="ts">
const props = defineProps<{
  mainText: string,
  title: string,
  img: string,
  pathName: string,
  pathCategory: string,
  pathGroup: string
}>()
</script>

<template>
  <router-link
    :to="{ name: pathName, params: { category: pathCategory, group: pathGroup } }"
    class="collect_vert">
    <div class="collect_vert_text">
      <p>{{title}}</p>
      <h2>{{mainText}}</h2>
    </div>
    <img :src="img" :alt="img" />
  </router-link>
</template>
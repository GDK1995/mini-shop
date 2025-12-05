<script setup lang="ts">
import { SHOW_ALL } from './../../store/constants.ts'

const props = defineProps<{
    title: string,
    pathName: string,
    pathCategory: string,
    pathGroup: string
}>()
</script>

<template>
  <div class="card_title">
    <h1>{{title}}</h1>
    <router-link
      :to="{ name: pathName, params: { category: pathCategory, group: pathGroup } }">
      {{SHOW_ALL}}
    </router-link>
  </div>
</template>

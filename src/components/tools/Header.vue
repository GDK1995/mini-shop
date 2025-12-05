<script setup lang="ts">
import { ref } from 'vue'

const isHasNotif = ref(false)
</script>

<template>
  <header>
    <img src="/icons/menu_icon.svg" alt="menu" />
    <p>GEM Store</p>
    <img v-if="isHasNotif" src="/icons/notif_icon.svg" alt="notif" />
    <img v-else src="/icons/notif_not_icon.svg" alt="notif not" />
  </header>
</template>
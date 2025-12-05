<script setup lang="ts">
import Header from './../components/tools/Header.vue'
import NavBottom from './../components/tools/NavBottom.vue'
</script>

<template>
  <Header />
  <section class="home">
    <router-view />
  </section>
  <NavBottom />
</template>
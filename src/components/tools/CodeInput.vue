<script setup lang="ts">
const countOfNumber = 4
</script>

<template>
  <div class="code">
    <input
      v-for="(_, index) in countOfNumber"
      :key="index"
      type="text"
      maxlength="1"
      inputmode="numeric"/>
  </div>
</template>
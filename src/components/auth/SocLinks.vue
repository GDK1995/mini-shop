<script setup lang="ts">
const socLink = [
  'https://www.apple.com',
  'https://www.google.com',
  'https://www.facebook.com/?sk=lf'
]

const socIcons = [
  '/icons/apple_icon.svg',
  '/icons/gmail_icon.svg',
  '/icons/facebook_icon.svg'
]
</script>

<template>
  <div>
    <a v-for="(item, index) in socLink" :key="index"
      :href="item">
      <img :src="socIcons[index]" :alt="item"/>
    </a>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue'
const imgList = ['/img/women_clothes.png', '/img/clothes_women1.jpg', '/img/clothes_women2.jpg', '/img/clothes_women3.jpg']

const selectedSlide = ref(0)

let interval = null

onMounted(() => {
    interval = setInterval(() => {
        selectedSlide.value = (selectedSlide.value + 1) % imgList.length
    }, 2900)
})

onUnmounted(() => {
    clearInterval(interval)
})
</script>

<template>
  <article class="card">
    <div class="points">
      <div
        type="radio"
        v-for="(_, index) in imgList"
        :key="index"
        class="points_item"
        :class="{'points_item_active': selectedSlide === index}">
      </div>
    </div>
    <div class="slide">
      <img
        v-for="(item, index) in imgList"
        :key="item + index"
        :src="item"
        :alt="`clothes${index}`" />
    </div>
  </article>
</template>
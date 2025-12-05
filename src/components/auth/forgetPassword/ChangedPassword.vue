<script setup lang="ts">
import { ref } from 'vue'
import ConfirmDirectBtn from './../../tools/ConfirmDirectBtn.vue'

const emits = defineEmits(['close'])

let startY = 0
let currentY = 0
let isDragging = false

const onTouchStart = (e: TouchEvent) => {
    startY = e.touches[0].clientY
    isDragging = true
}

const onTouchMove = (e: TouchEvent) => {
  if (!isDragging) return
  currentY = e.touches[0].clientY

  const diff = currentY - startY

  // визуально двигаем модалку вниз
  if (diff > 0) {
    const modal = document.querySelector(".changed_pasword") as HTMLElement
    modal.style.transform = `translateY(${diff}px)`
  }
}

const onTouchEnd = () => {
  isDragging = false
  const diff = currentY - startY

  const modal = document.querySelector(".changed_pasword") as HTMLElement

  // Если свайп был достаточно большой — закрываем
  if (diff > 100) {
    emits('close')
  } else {
    // возвращаем модалку назад
    modal.style.transform = 'translateY(0)'
  }
}
</script>

<template>
    <div
      class="changed_pasword"
      @touchstart="onTouchStart"
      @tuchmove="onTouchMove"
      @toucjend="onTouchEnd">
      <img src="/icons/confirmed_icon.svg" alt="confirmed"/>
      <h3>Your password has been changed</h3>
      <p>Welcome back! Discover now!</p>
      <ConfirmDirectBtn
        title="BROWSE HOME"/>
    </div>
    <div class="background" @click="$emits('close')"></div>
</template>
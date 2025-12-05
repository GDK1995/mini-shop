<script setup lang="ts">
const props = defineProps<{
  title: string
}>()

const emits = defineEmits(['action'])

const doAction = function () {
  emits('action')
}
</script>

<template>
  <button
    type="submit"
    class="confirm_bttn"
    @click.prevent="doAction">
    {{ title }}
  </button>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  title: string,
  ids: string
}>()

const emits = defineEmits(['update-value'])

const isVisible = ref(false)
const passwordTxt = ref('')

const toggleVisibility = function () {
  isVisible.value = !isVisible.value
}

const updateValue = function () {
  emits('update-value', props.ids, passwordTxt.value)
}
</script>

<template>
  <div class="icon_input_after">
    <label
      :class="{'form_label_active' : passwordTxt !== ''}"
      class="form_label"
      :for="ids">{{title}}</label>
    <img
      v-if="isVisible"
      src="/icons/visibility_password.svg"
      alt="visibility"
      @click="toggleVisibility"/>
    <img
      v-else
      src="/icons/visibility_off_password.svg"
      alt="visibility_off"
      @click="toggleVisibility"/>
    <input
      :type="[isVisible ? 'text' : 'password']"
      :id="ids"
      @input="updateValue"
      v-model="passwordTxt"/>
  </div>
</template>
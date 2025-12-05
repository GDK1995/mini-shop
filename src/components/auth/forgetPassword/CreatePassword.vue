<script setup lang="ts">
import { ref, computed } from 'vue'
import CodeInput from '../../tools/CodeInput.vue'
import ConfirmBtn from '../../tools/ConfirmBtn.vue'
import IconInput from '../../tools/IconInput.vue'
import ChangedPassword from './ChangedPassword.vue'

const inptTitle = ['New password', 'Confirm password']
const inptIds = ['password', 'confirm']

const isResend = ref(false)
const isOpened = ref(false)
const newPassword = ref('')
const confirmedPassword = ref('')

const isActive = computed(() => {
  return newPassword.value !== '' && confirmedPassword.value !== '' && newPassword.value === confirmedPassword.value
})

const updateValue = function (field, value) {
  field === 'password' ? newPassword.value = value : confirmedPassword.value = value
}

const toggleConfirmedPage = function () {
  isOpened.value = !isOpened.value
}
</script>

<template>
  <h1 class="font_bold_24">Create new password</h1>
  <p class="extra_text">Your new password must be different from previously used password</p>
  <form class="form_item">
    <IconInput
      v-for="(elem, index) in inptTitle"
      :key="index + elem"
      :ids="inptIds[index]"
      :title="elem"
      @update-value="updateValue"/>
    <ConfirmBtn
      :disabled="!isActive"
      title="CONFIRM"
      @action="toggleConfirmedPage"/>
  </form>
  <ChangedPassword
    v-if="isOpened"
    @close="toggleConfirmedPage"/>
</template>
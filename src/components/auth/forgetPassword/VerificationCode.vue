<script setup lang="ts">
import { ref } from 'vue'
import CodeInput from '../../tools/CodeInput.vue'
import ConfirmBtn from '../../tools/ConfirmBtn.vue'

const isResend = ref(false)
</script>

<template>
  <h1 class="font_bold_24">Verification code</h1>
  <p class="extra_text">Please enter the verification code we sent to your email address</p>
  <CodeInput />
  <p v-if="isResend" class="verif_btn">Resend in</p>
  <ConfirmBtn v-else title="RESEND"/>
</template>
<script setup lang="ts">
import AuthBttn from '../../tools/AuthBttn.vue'
</script>

<template>
  <h1 class="font_bold_24">Forgot password?</h1>
  <p class="extra_text">Enter email associated with your account and we’ll send and email with intructions to reset your password</p>
  <div class="icon_input">
    <img src="/icons/email_icon.svg" alt="email"/>
    <input type="email" placeholder="enter your email here"/>
  </div>
  <AuthBttn
    title="SEND"
    routeName="verification"/>
</template>
<script setup lang="ts">
import AuthBttn from './../tools/AuthBttn.vue'
import AuthInput from './../tools/AuthInput.vue'
import SocLinks from './SocLinks.vue'

const logTypes = ['text', 'email', 'password', 'password']
const logIds = ['text', 'email', 'password', 'confirm-password']
const logTitle = ['Enter name', 'Email', 'Password', 'Confirm password']
</script>

<template>
  <h1 class="font_24">Create your account</h1>
  <form class="form_item">
    <AuthInput
      v-for="(elem, index) in logTypes"
      :key="index + elem"
      :type="elem"
      :ids="logIds[index]"
      :title="logTitle[index]"/>
    <AuthBttn
      title="SIGN UP"
      routeName="login"/>
  </form>
  <p class="auth_txt">or sign up with</p>
  <SocLinks class="soc_links"/>
  <h5>Already have account?
    <router-link :to="{name: 'login'}">Log In</router-link>
  </h5>
</template>

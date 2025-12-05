<script setup lang="ts">
import AuthBttn from './../tools/AuthBttn.vue'
import AuthInput from './../tools/AuthInput.vue'
import SocLinks from './SocLinks.vue'

const logTypes = ['email', 'password']
const logTitle = ['Email', 'Password']
</script>

<template>
  <h1 class="font_24">Log into your account</h1>
  <form class="form_item">
    <AuthInput
      v-for="(elem, index) in logTypes"
      :key="index + elem"
      :type="elem"
      :ids="elem"
      :title="logTitle[index]"/>
    <router-link :to="{name: 'forgot-password'}" class="frgt_pass_bttn">
      Forgot password?
    </router-link>
    <AuthBttn
      title="LOG IN"
      routeName="main"/>
  </form>
  <p class="auth_txt">or log in with</p>
  <SocLinks class="soc_links"/>
  <h5>Don't have an account?
    <router-link :to="{name: 'signup'}">Sign Up</router-link>
  </h5>
</template>

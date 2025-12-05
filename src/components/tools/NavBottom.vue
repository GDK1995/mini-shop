<script setup lang="ts">
import { ref } from 'vue'
import { HOME_ICON, SEARCH_ICON, CART_ICON, PROFILE_ICON } from './../../store/constants.ts'

const navIcons = [
    HOME_ICON,
    SEARCH_ICON,
    CART_ICON,
    PROFILE_ICON
]
const navLinks = [
    'home',
    'search-page',
    '',
    ''
]

const selectedPage = ref(0)

const selectPage = function (ind) {
    selectedPage.value = ind
}
</script>

<template>
  <nav
    class="nav_bottom">
    <router-link
      v-for="(item, index) in navLinks"
      :key="item + index"
      :to="{ name: item }"
      :class="{'active' : selectedPage === index}">
      <p
        v-html="navIcons[index]"
        @click="selectPage(index)"></p>
    </router-link>
  </nav>
</template>
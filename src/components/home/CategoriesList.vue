<script setup lang="ts">
import { ref } from 'vue'
import { categoriesList, ACCESSORISE_ICON, WOMEN_ICON, MEN_ICON, BEAUTY_ICON } from './../../store/constants.ts'

const iconList = [WOMEN_ICON, MEN_ICON, ACCESSORISE_ICON, BEAUTY_ICON]

const selectedCateg = ref(0)

const selectCateg = function (ind) {
    selectedCateg.value = ind
}
</script>

<template>
  <ul
    class="categorise">
    <li
      v-for="(item, index) in categoriesList"
      :key="item + index"
      :class="{'categories_active' : index === selectedCateg}"
      @click="selectCateg(index)">
      <div v-html="iconList[index]"></div>
      <p>{{item}}</p>
    </li>
  </ul>
</template>
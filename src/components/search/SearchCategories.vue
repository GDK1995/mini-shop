<script setup lang="ts">
import { ref } from 'vue'
import CategoriesList from './../filter/CategoriesList.vue'

const categText = ['WOMEN', 'MAN', 'ACCESSORISE', 'BEAUTY', 'SHOES']
const categImg = ['/img/dress_categ.png', '/img/men_categ.png', '/img/bag_categ.png', '/img/beauty_categ.webp', '/img/shoes_categ.png']
const categColor = ['haki', 'gray_dark', 'ground', 'pale_pink', 'gray_green']

const selectedCategorise = ref(null)

const selectCategory = function (ind) {
  selectedCategorise.value = ind === selectedCategorise.value ? null : ind
}
</script>

<template>
  <ul class="categorises">
    <li v-for="(item, index) in categImg"
      :key="item + index"
      @click="selectCategory(index)">
      <article
        :class="categColor[index]">
        <h2>
          {{categText[index]}}
        </h2>
        <img :src="item" :alt="item" />
      </article>
      <CategoriesList
        :class="{ 'categorise_list_close': selectedCategorise !== index }"/>
    </li>
  </ul>
</template>
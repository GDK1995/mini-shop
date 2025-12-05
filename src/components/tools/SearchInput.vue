<script setup lang="ts">
import { ref } from 'vue'
import { RECENT_SEARCHES, CLOSE_ICON, TRASH_ICON, SEARCH_ICON_18 } from './../../store/constants.ts'

const query = ref('')
const recentSearch = ref(['dress', 'skirt', 'coat'])

const doEmpty = function () {
    query.value = ''
}

const removeFromRecentSearch = function (index) {
  recentSearch.value.splice(index, 1)
}

const removeAllFromRecentSearch = function () {
  recentSearch.value = []
}
</script>

<template>
  <div class="search_input">
    <div v-html="SEARCH_ICON_18" class="svg"></div>
    <input type="search" placeholder="Search" v-model="query"/>
    <div
      v-html="CLOSE_ICON"
      class="svg icon_vision"
      :class="{'icon_vision_active': !!query}"
      @click="doEmpty"></div>
  </div>
  <transition name="fade-slide">
    <div v-show="recentSearch.length"
      class="search_wrapper">
      <div class="search_items_title">
        <p>{{RECENT_SEARCHES}}</p>
        <span
          @click="removeAllFromRecentSearch"
          v-html="TRASH_ICON"></span>
      </div>
      <div class="search_items_block">
        <div
          v-for="(item, index) in recentSearch"
          :key="item + index"
          class="search_item">
          <span class="search_item_txt">{{item}}</span>
          <span @click="removeFromRecentSearch(index)" v-html="CLOSE_ICON"></span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ARROW_ICON } from './../../store/constants.ts'

const categList = [
    {
        type: 'Jacket',
        count: 125
    },
    {
        type: 'Dress',
        count: 55
    },
    {
        type: 'Skirt',
        count: 23
    },
    {
        type: 't-shirt',
        count: 223
    }
]
</script>

<template>
  <div class="categorise_list scroll-hidden">
    <ul class="categorise_list_items">
      <li
        v-for="(item, index) in categList"
        :key="item.type + index">
        <router-link :to="{name: 'sale items', params: { category: 'women', group: 'dress' }}">
          <h3>{{item.type}}</h3>
          <div class="categorise_list_text">
            <p class="categorise_list_text_count">
              {{item.count}} items
            </p>
            <p v-html="ARROW_ICON"
              class="categorise_list_text_icon"></p>
          </div>
        </router-link>
      </li>
    </ul>
  </div>
</template>
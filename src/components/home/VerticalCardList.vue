<script setup lang="ts">
import { FEATURE_PRODUCTS } from './../../store/constants.ts'
import SalesMainItem from './../tools/SalesMainItem.vue'
import TitleShowAll from './TitleShowAll.vue'

const itemsList = [
  {
    id: 1,
    img: '/img/clothes_recmended2.png',
    price: 5.9,
    salePrice: 3.9,
    currency: 'KZ',
    title: 'Turtleneck Sweater'
  },
  {
    id: 2,
    img: '/img/clothes_recmended.png',
    price: 100.9,
    salePrice: 50.9,
    currency: 'KZ',
    title: 'Long Sleeve Dress'
  },
  {
    id: 3,
    img: '/img/clothes_recmended2.png',
    price: 1025.9,
    salePrice: 852.1,
    currency: 'KZ',
    title: 'Long Skirt'
  },
  {
    id: 4,
    img: '/img/clothes_recmended.png',
    price: 10.9,
    salePrice: 2.9,
    currency: 'KZ',
    title: 'Long Sleeve Dress'
  }
]
</script>

<template>
  <div class="vertical_card">
    <TitleShowAll
      :title="FEATURE_PRODUCTS"
      pathName="sale items"
      pathCategory="women"
      pathGroup="recommended"/>
    <div class="vertical_card_list">
      <ul>
        <li
          v-for="(item, index) in itemsList"
          :key="item + index">
          <SalesMainItem
            :saleItem="item"/>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RECOMMENDED } from './../../store/constants.ts'
import SaleHorizontalItem from './../tools/SaleHorizontalItem.vue'
import TitleShowAll from './TitleShowAll.vue'

const itemsList = [
  {
    id: 1,
    img: '/img/recommended_clothes.png',
    price: 5.9,
    salePrice: 3.9,
    currency: 'KZ',
    title: 'White fashion hoodie'
  },
  {
    id: 2,
    img: '/img/recommended_clothes2.png',
    price: 100.9,
    salePrice: 50.9,
    currency: 'KZ',
    title: 'Cotton Sleeve Dress'
  },
  {
    id: 3,
    img: '/img/recommended_clothes.png',
    price: 1025.9,
    salePrice: 852.1,
    currency: 'KZ',
    title: 'Long Skirt Fashion Glow'
  },
  {
    id: 4,
    img: '/img/recommended_clothes2.png',
    price: 10.9,
    salePrice: 2.9,
    currency: 'KZ',
    title: 'Long Sleeve Dress'
  }
]
</script>

<template>
  <div class="horizontal_card">
    <TitleShowAll
      :title="RECOMMENDED"
      pathName="sale items"
      pathCategory="women"
      pathGroup="feature"/>
    <div class="horizontal_card_list">
      <ul>
        <li
          v-for="(item, index) in itemsList"
          :key="item + index">
          <SaleHorizontalItem
            :saleItem="item"/>
        </li>
      </ul>
    </div>
  </div>
</template>

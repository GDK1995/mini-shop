<script setup lang="ts">
const props = defineProps<{
    saleItem: object
}>()
</script>

<template>
  <router-link :to="{ name: 'sale-item-details', params: { id: saleItem.id }}">
    <article class="sale_card_item">
      <img :src="saleItem.img" :alt="saleItem.img" />
      <div>
        <h2>
          {{saleItem.title}}
        </h2>
        <p>
          {{saleItem.price}} {{saleItem.currency}}
        </p>
      </div>
    </article>
  </router-link>
</template>
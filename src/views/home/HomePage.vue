<script setup lang="ts">
import CategoriesList from './../../components/home/CategoriesList.vue'
import CardList from './../../components/home/CardList.vue'
import VerticalCardList from './../../components/home/VerticalCardList.vue'
import CollectionsHorizontal from './../../components/home/CollectionsHorizontal.vue'
import HorizontalCardList from './../../components/home/HorizontalCardList.vue'
import CollectionsBlock from './../../components/home/CollectionsBlock.vue'
import { NEW_COLLECTION, NEW_COLLECTION_TEXT } from './../../store/constants.ts'
</script>

<template>
  <main class="home_mine">
    <CategoriesList />
    <CardList />
    <VerticalCardList />
    <CollectionsHorizontal
      :mainText="NEW_COLLECTION_TEXT"
      :title="NEW_COLLECTION"
      img="/img/new_collection.png"
      pathName="sale items"
      pathCategory="women"
      pathGroup="new"/>
    <HorizontalCardList />
    <CollectionsBlock />
  </main>
</template>
<script setup lang="ts">
import TitleShowAll from './TitleShowAll.vue'
import CollectionsVertical from './CollectionsVertical.vue'
import CollectionsHorizontal from './CollectionsHorizontal.vue'
import { FOURTH_COLLECTION_TITLE, FOURTH_COLLECTION_TEXT, THIRD_COLLECTION_TITLE, THIRD_COLLECTION_TEXT, SECOND_COLLECTION_TITLE, SECOND_COLLECTION_TEXT, FIRST_COLLECTION_TITLE, FIRST_COLLECTION_TEXT, TOP_COLLECTION } from './../../store/constants.ts'
</script>

<template>
  <TitleShowAll
    :title="TOP_COLLECTION"
    pathName="sale items"
    pathCategory="women"
    pathGroup="top"/>
  <CollectionsHorizontal
    :mainText="FIRST_COLLECTION_TEXT"
    :title="FIRST_COLLECTION_TITLE"
    img="/img/sale_women.png"
    pathName="sale items"
    pathCategory="women"
    pathGroup="sale"/>
  <CollectionsHorizontal
    :mainText="SECOND_COLLECTION_TEXT"
    :title="SECOND_COLLECTION_TITLE"
    img="/img/styled_wmoen.png"
    pathName="sale items"
    pathCategory="women"
    pathGroup="new"/>
  <div class="collect_block_vert">
    <CollectionsVertical
      :mainText="THIRD_COLLECTION_TEXT"
      :title="THIRD_COLLECTION_TITLE"
      img="/img/t-shirts_clothes.png"
      pathName="sale items"
      pathCategory="women"
      pathGroup="t-shirts"/>
    <CollectionsVertical
      :mainText="FOURTH_COLLECTION_TEXT"
      :title="FOURTH_COLLECTION_TITLE"
      img="/img/dress_clothes.png"
      pathName="sale items"
      pathCategory="dress"
      pathGroup="new"/>
  </div>
</template>
<script setup lang="ts">
import ToolbarCard from '@/widgets/toolbar/ui/ToolbarCard.vue'
import draggable from 'vuedraggable'
import { watchEffect } from 'vue'
import { useCardsStore } from '@/shared/store/store'

const store = useCardsStore()

watchEffect(() => {
  console.log(store.toolbarCards)
})
</script>

<template>
  <div
    class="p-[30px] border-r border-[#e4e6f1] h-[100%] max-w-[270px] w-[100%] max-lg:max-w-[100%] max-sm:p-[15px]"
  >
    <draggable
      v-model="store.toolbarCards"
      item-key="title"
      class="grid grid-cols-2 gap-[10px] h-[100%] justify-start content-start max-lg:grid-cols-1"
      animation="200"
      group="cards"
    >
      <template #item="{ element }">
        <ToolbarCard :title="element.title" :img="element.img" @click="store.addToArea(element)" />
      </template>
    </draggable>
  </div>
</template>

<style scoped></style>

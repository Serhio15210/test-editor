<script setup lang="ts">
import { useCardsStore } from '@/shared/store/store'
import { Card } from '@/shared/types'
import { h } from 'vue'
const store = useCardsStore()
const cardComponents: Record<string, (card: Card) => any> = {
  image: (card) =>
    card.content
      ? h('img', {
          src: card.content,
          alt: card.title,
          class: 'w-[100%] h-[100%] aspect-video rounded-[4px]',
        })
      : null,
  headline: (card) =>
    card.content
      ? h('h1', {
          innerHTML: card.content,
          class: 'text-[22px] font-bold capitalize text-center break-all',
        })
      : null,
  paragraph: (card) =>
    card.content
      ? h('p', {
          innerHTML: card.content,
          class: 'text-center text-[#97aacd] capitalize break-all',
        })
      : null,
  button: (card) =>
    card.content
      ? h('button', {
          innerHTML: card.content,
          class: 'bg-[#4368e0] text-white rounded-[4px] px-[30px] py-[10px] capitalize break-all',
        })
      : null,
}
const getComponent = (card: Card) => {
  const type = card.title
  const renderFn = cardComponents[type]
  return renderFn ? renderFn(card) : card.content
}
</script>

<template>
  <transition-group
    tag="div"
    name="previewList"
    class="flex flex-1 flex-col items-center gap-[30px] px-[46px] py-[30px] bg-white overflow-y-auto max-lg:col-span-2 max-sm:p-[15px]"
  >
    <div v-for="card in store.cardsList" :key="card.id">
      <component :is="getComponent(card)" />
    </div>
  </transition-group>
</template>

<style scoped>
.previewList-move {
  transition: transform 0.3s;
}
</style>

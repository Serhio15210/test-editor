<script setup lang="ts">
import draggable from 'vuedraggable'
import { ref, watchEffect } from 'vue'
import { useCardsStore } from '@/shared/store/store'
import WorkAreaCard from '@/widgets/work-area/ui/WorkAreaCard.vue'

const store = useCardsStore()
const selectCardId = ref<string>('')

const dragging = ref(false) // игнорим клик во время/после драга на тик

const toggleCard = (id: string) => {
  if (dragging.value) return
  selectCardId.value = selectCardId.value === id ? '' : id
}
</script>

<template>
  <draggable
    v-model="store.cardsList"
    group="cards"
    class="flex flex-col flex-1 px-[30px] py-[25px] gap-[15px] bg-[#f5f5fc] max-w-[538px] w-[100%] max-lg:max-w-[100%] max-sm:p-[15px]"
    animation="200"
    item-key="id"
  >
    <template #item="{ element, index }">
      <transition-group tag="div" name="list" class="flex flex-col gap-2">
        <WorkAreaCard
          :card="element"
          :is-active="selectCardId === element.id"
          @click="toggleCard(element.id)"
          @on-move-up="store.moveUp(index)"
          @on-move-down="store.moveDown(index)"
          @on-clone="store.clone(element, index)"
          @on-delete="store.deleteCard(element)"
          @on-edit="(value) => store.editCard(element.id, value)"
        />
      </transition-group>
    </template>
  </draggable>
</template>

<style scoped>
.list-move {
  transition: transform 0.3s;
}
</style>

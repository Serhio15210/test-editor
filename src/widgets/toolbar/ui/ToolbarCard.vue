<script setup lang="ts">
type Props = {
  title: string
  img: string
}
const props = defineProps<Props>()
</script>

<template>
  <div
    class="flex flex-col gap-[10px] bg-[#f6f9fe] rounded-[6px] items-center justify-center w-[100px] h-[83px] cursor-grab select-none"
    draggable="true"
    @dragstart="(e) => e.dataTransfer.setData('card', JSON.stringify(props))"
  >
    <img :src="props.img" :alt="props.title" />
    <p class="text-center text-xs capitalize">{{ props.title }}</p>
  </div>
</template>

<style scoped></style>

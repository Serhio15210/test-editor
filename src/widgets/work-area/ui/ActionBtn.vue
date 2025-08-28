<script setup lang="ts">
const props = defineProps<{
  img: string
}>()
</script>

<template>
  <button
    class="w-[21px] h-[21px] flex items-center justify-center rounded-[2px] hover:bg-[#4b97b8] transition-all"
  >
    <img :src="props.img" :alt="props.img" class="w-[10px] h-[12px]" />
  </button>
</template>

<style scoped></style>

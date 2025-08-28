<script setup lang="ts">
import type { Card } from '@/shared/types'
import ActionBtn from '@/widgets/work-area/ui/ActionBtn.vue'

const props = defineProps<{ card: Card; isActive: boolean }>()
const emit = defineEmits<{
  (e: 'click'): void
  (e: 'on-move-up'): void
  (e: 'on-move-down'): void
  (e: 'on-clone'): void
  (e: 'on-delete'): void
  (e: 'on-edit', value: string): void
}>()

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const url = URL.createObjectURL(file)
    emit('on-edit', url)
  }
}
</script>

<template>
  <div
    class="flex flex-col gap-[10px] rounded-[6px] px-[10px] py-[15px] items-center w-[100%] cursor-pointer select-none transition-colors duration-300 ease-in-out relative"
    :class="{ 'bg-blue-100': props.isActive, 'bg-white': !props.isActive }"
    @click="emit('click')"
  >
    <img :src="props.card.img" class="w-[20px] h-[20px]" :alt="props.card.title" />
    <p class="text-xs text-center capitalize">{{ props.card.title }}</p>

    <div
      v-if="props.isActive"
      class="absolute top-[-27px] right-[10px] flex flex-row gap-[5px] z-20"
      @click.stop
    >
      <div class="bg-[#449cf4] rounded-t-[3px] p-[3px] flex flex-row items-center justify-center">
        <ActionBtn img="/arrowDown.svg" @click="emit('on-move-down')" />
        <ActionBtn img="/arrowUp.svg" @click="emit('on-move-up')" />
      </div>
      <div class="bg-[#68c2e9] rounded-t-[3px] p-[3px] flex flex-row items-center justify-center">
        <ActionBtn img="/copy.svg" @click="emit('on-clone')" />
        <ActionBtn img="/trash.svg" @click="emit('on-delete')" />
      </div>
    </div>

    <Transition
      appear
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform opacity-0"
      enter-to-class="transform opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="transform opacity-100"
      leave-to-class="transform opacity-0"
    >
      <div
        v-if="props.isActive"
        class="w-full bg-white p-[5px] mt-2 rounded border border-[#e4e6f1]"
        @click.stop
      >
        <input
          v-if="props.card.title !== 'image'"
          type="text"
          class="w-full outline-none border border-[#e4e6f1] rounded-[2px] p-[5px] text-[11px]"
          placeholder="Type something..."
          :value="props.card.content"
          @input="emit('on-edit', ($event.target as HTMLInputElement).value)"
        />
        <input
          v-else
          type="file"
          accept="image/*"
          class="w-full outline-none border border-[#e4e6f1] rounded-[2px] p-[5px] text-[11px]"
          @change="onFileChange"
        />
      </div>
    </Transition>
  </div>
</template>

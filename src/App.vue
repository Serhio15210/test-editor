<script setup>
import Header from '@/ui/header/Header.vue'
import Toolbar from '@/widgets/toolbar/Toolbar.vue'
import WorkArea from '@/widgets/work-area/WorkArea.vue'
import ResultView from '@/widgets/result-view/ResultView.vue'
</script>

<template>
  <main class="bg-gray-100 h-[100dvh] p-[40px] max-lg:p-[20px]">
    <section
      class="flex flex-col max-w-[1440px] h-[100%] mx-auto bg-white rounded-2xl overflow-hidden"
    >
      <Header />
      <div class="flex flex-row flex-1 max-lg:grid max-lg:grid-cols-2">
        <Toolbar />
        <WorkArea />
        <ResultView />
      </div>
    </section>
  </main>
</template>

<style scoped></style>

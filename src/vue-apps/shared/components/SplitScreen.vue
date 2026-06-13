<script setup>
import { ref } from 'vue';

const props = defineProps({
  leftHTML: { type: String, default: '' },
  rightHTML: { type: String, default: '' },
  xl: { type: Number, default: 50 },
});

const leftWidth = ref(`${props.xl}%`);
const rightWidth = ref(`${100 - props.xl}%`);
const isResizing = ref(false);
const startPosX = ref(0);

function resize(event) {
  if (!isResizing.value) return;
  const newLeftWidth = ((event.clientX - startPosX.value) / window.innerWidth) * 100;
  leftWidth.value = `${newLeftWidth}%`;
  rightWidth.value = `${100 - newLeftWidth}%`;
}

function startResizing(event) {
  isResizing.value = true;
  startPosX.value = event.clientX;
}

function stopResizing() {
  isResizing.value = false;
}
</script>

<template>
  <div
    class="h-full w-full flex overflow-hidden"
    @mouseleave="stopResizing"
    @click="stopResizing"
  >
    <div
      :style="{ width: leftWidth }"
      class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex flex-col"
      @mousemove="isResizing && resize($event)"
      v-html="leftHTML"
    />

    <div
      class="w-1 cursor-col-resize bg-gray-300"
      @mousedown="startResizing"
      @mouseup="stopResizing"
    />

    <div
      :style="{ width: rightWidth }"
      class="bg-gradient-to-l from-green-500 to-teal-600 text-white flex flex-col items-start"
      @mousemove="isResizing && resize($event)"
      v-html="rightHTML"
    />
  </div>
</template>
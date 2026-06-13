<script setup lang="ts">
import { useMotherState, useMotherEmit } from '@frameworks/bridge/vue';

const count = useMotherState('count');
const emit = useMotherEmit();

function increment() {
  count.value++;
  emit('counter:increment', { from: 'vue', value: count.value });
}

function decrement() {
  count.value--;
  emit('counter:decrement', { from: 'vue', value: count.value });
}
</script>

<template>
  <div class="p-4 rounded-lg border border-green-300 bg-green-50 dark:bg-green-900/20 dark:border-green-700">
    <h3 class="text-sm font-semibold text-green-700 dark:text-green-300 mb-2">Vue Counter</h3>
    <div class="flex items-center gap-3">
      <button
        @click="decrement"
        class="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600 text-lg font-bold"
      >
        -
      </button>
      <span class="text-2xl font-mono min-w-[3rem] text-center">{{ count }}</span>
      <button
        @click="increment"
        class="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600 text-lg font-bold"
      >
        +
      </button>
    </div>
  </div>
</template>

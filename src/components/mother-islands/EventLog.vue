<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import bridge from '@frameworks/bridge/bridge';

interface LogEntry {
  event: string;
  data: any;
  time: string;
}

const logs = ref<LogEntry[]>([]);

function onEvent(event: string, data: any) {
  logs.value.unshift({
    event,
    data,
    time: new Date().toLocaleTimeString(),
  });
  if (logs.value.length > 50) logs.value.length = 50;
}

const unsubs: (() => void)[] = [];

onMounted(() => {
  unsubs.push(bridge.on('counter:increment', (d) => onEvent('counter:increment', d)));
  unsubs.push(bridge.on('counter:decrement', (d) => onEvent('counter:decrement', d)));
});

onUnmounted(() => unsubs.forEach(fn => fn()));
</script>

<template>
  <div class="p-4 rounded-lg border border-purple-300 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-700">
    <h3 class="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-2">Event Log (Vue)</h3>
    <div class="max-h-40 overflow-y-auto text-xs font-mono space-y-1">
      <div v-if="logs.length === 0" class="text-gray-400 italic">No events yet</div>
      <div
        v-for="(entry, i) in logs"
        :key="i"
        class="flex gap-2"
      >
        <span class="text-gray-400 shrink-0">{{ entry.time }}</span>
        <span class="text-purple-600 dark:text-purple-400 shrink-0">{{ entry.event }}</span>
        <span class="text-gray-600 dark:text-gray-400 truncate">{{ JSON.stringify(entry.data) }}</span>
      </div>
    </div>
  </div>
</template>

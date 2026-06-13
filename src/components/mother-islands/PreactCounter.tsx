import { useMotherState, useMotherEmit } from '@frameworks/bridge/preact';

export default function PreactCounter() {
  const [count, setCount] = useMotherState<number>('count');
  const emit = useMotherEmit();

  function increment() {
    setCount(count + 1);
    emit('counter:increment', { from: 'preact', value: count + 1 });
  }

  function decrement() {
    setCount(count - 1);
    emit('counter:decrement', { from: 'preact', value: count - 1 });
  }

  return (
    <div class="p-4 rounded-lg border border-blue-300 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-700">
      <h3 class="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2">Preact Counter</h3>
      <div class="flex items-center gap-3">
        <button
          onClick={decrement}
          class="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 text-lg font-bold"
        >
          -
        </button>
        <span class="text-2xl font-mono min-w-[3rem] text-center">{count}</span>
        <button
          onClick={increment}
          class="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 text-lg font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}

import { ref, computed, onMounted, onUnmounted, type Ref } from 'vue';
import bridge from './bridge';
import type { Unsubscribe } from './types';

export function useMotherState<T>(key: string): Ref<T> {
  const value = ref(bridge.getState<T>(key)) as Ref<T>;

  let unsub: Unsubscribe | null = null;
  onMounted(() => {
    unsub = bridge.subscribe<T>(key, (newVal) => {
      value.value = newVal;
    });
  });
  onUnmounted(() => unsub?.());

  return computed({
    get: () => value.value,
    set: (val: T) => bridge.setState(key, val),
  });
}

export function useMotherEmit() {
  return (event: string, data?: any) => bridge.emit(event, data);
}

export function useMotherOn(event: string, fn: (data: any) => void) {
  let unsub: Unsubscribe | null = null;
  onMounted(() => { unsub = bridge.on(event, fn); });
  onUnmounted(() => unsub?.());
}

export function useSlot(name: string): Ref<string> {
  return useMotherState<string>(`__slot:${name}`);
}

/* FUTURE: useSlotComponent(name) — retrieves a component factory registered
   via bridge.slot.setComponent(name, factory). Returns a defineComponent
   that dynamically renders the registered framework component instead of
   raw HTML strings. */

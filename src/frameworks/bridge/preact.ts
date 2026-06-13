import { useState, useEffect, useCallback } from 'preact/hooks';
import bridge from './bridge';
import type { Unsubscribe } from './types';

export function useMotherState<T>(key: string): [T, (val: T) => void] {
  const [value, setValue] = useState<T>(bridge.getState<T>(key));

  useEffect(() => {
    const unsub: Unsubscribe = bridge.subscribe<T>(key, (newVal) => {
      setValue(newVal);
    });
    return () => unsub();
  }, [key]);

  const setMotherState = useCallback((val: T) => {
    bridge.setState(key, val);
  }, [key]);

  return [value, setMotherState];
}

export function useMotherEmit() {
  return useCallback((event: string, data?: any) => {
    bridge.emit(event, data);
  }, []);
}

export function useMotherOn(event: string, fn: (data: any) => void) {
  useEffect(() => {
    const unsub: Unsubscribe = bridge.on(event, fn);
    return () => unsub();
  }, [event, fn]);
}

export function useSlot(name: string): [string, (html: string) => void] {
  return useMotherState<string>(`__slot:${name}`);
}

/* FUTURE: useSlotComponent(name) — returns the component factory stored
   via bridge.slot.setComponent(name, factory). Returns a Preact component
   type or null for dynamic component-level slot content. */

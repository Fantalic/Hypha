import type { MotherBridge, Listener, Unsubscribe } from './types';

declare global {
  interface Window {
    __motherBridge: MotherBridge;
  }
}

const state: Record<string, any> = {};
const stateSubs: Record<string, Set<Listener>> = {};
const eventSubs: Record<string, Set<Listener>> = {};

const bridge: MotherBridge = {
  getState<T>(key: string): T {
    return state[key] as T;
  },

  setState<T>(key: string, value: T): void {
    state[key] = value;
    stateSubs[key]?.forEach(fn => fn(value));
  },

  subscribe<T>(key: string, fn: (value: T) => void): Unsubscribe {
    if (!stateSubs[key]) stateSubs[key] = new Set();
    stateSubs[key].add(fn);
    return () => stateSubs[key]?.delete(fn);
  },

  emit(event: string, data?: any): void {
    eventSubs[event]?.forEach(fn => fn(data));
  },

  on(event: string, fn: Listener): Unsubscribe {
    if (!eventSubs[event]) eventSubs[event] = new Set();
    eventSubs[event].add(fn);
    return () => eventSubs[event]?.delete(fn);
  },

  slot: {
    set(name: string, html: string): void {
      this.setState(`__slot:${name}`, html);
    },
    get(name: string): string | undefined {
      return this.getState<string | undefined>(`__slot:${name}`);
    },
    onChange(name: string, fn: Listener): Unsubscribe {
      return this.subscribe(`__slot:${name}`, fn);
    },
    /* FUTURE: setComponent(name, factory) will store a component factory
       and emit 'slot:component:change' events so framework-specific
       consumers (vue.ts, preact.ts) can dynamically mount the registered
       component. This slot object will gain getComponent(name) and
       onComponentChange(name, fn) counterparts. */
  },
};

if (typeof window !== 'undefined') {
  window.__motherBridge = bridge;
}

export default bridge;

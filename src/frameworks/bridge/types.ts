export type Listener = (data: any) => void;
export type Unsubscribe = () => void;

export interface SlotRegistry {
  set(name: string, html: string): void;
  get(name: string): string | undefined;
  onChange(name: string, fn: (html: string) => void): Unsubscribe;
  /* FUTURE: setComponent(name, factory: () => any) — mount framework
     components instead of HTML strings. Consumers in vue.ts/preact.ts
     would listen for 'slot:component:change' events and dynamically
     mount the registered component factory. */
}

export interface MotherBridge {
  getState<T>(key: string): T;
  setState<T>(key: string, value: T): void;
  subscribe<T>(key: string, fn: (value: T) => void): Unsubscribe;
  emit(event: string, data?: any): void;
  on(event: string, fn: Listener): Unsubscribe;
  slot: SlotRegistry;
}

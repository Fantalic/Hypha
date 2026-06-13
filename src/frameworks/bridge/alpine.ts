import type { Alpine as AlpineType } from 'alpinejs';
import bridge from './bridge';

export function initMotherApp(Alpine: AlpineType) {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('darkMode') : null;
  const initialDarkMode = stored !== null ? JSON.parse(stored) : true;

  const store = Alpine.reactive({
    count: 0,
    message: '',
    sidebarToggle: false,
    darkMode: initialDarkMode,
  });

  bridge.setState('count', store.count);
  bridge.setState('message', store.message);
  bridge.setState('sidebarToggle', store.sidebarToggle);
  bridge.setState('darkMode', store.darkMode);

  Alpine.store('mother', {
    get count() { return store.count; },
    set count(val: number) {
      const old = store.count;
      if (old === val) return;
      store.count = val;
      bridge.setState('count', val);
      bridge.emit(val > old ? 'counter:increment' : 'counter:decrement', { from: 'alpine', value: val });
    },

    get message() { return store.message; },
    set message(val: string) {
      if (store.message === val) return;
      store.message = val;
      bridge.setState('message', val);
    },

    get sidebarToggle() { return store.sidebarToggle; },
    set sidebarToggle(val: boolean) {
      if (store.sidebarToggle === val) return;
      store.sidebarToggle = val;
      bridge.setState('sidebarToggle', val);
    },

    get darkMode() { return store.darkMode; },
    set darkMode(val: boolean) {
      if (store.darkMode === val) return;
      store.darkMode = val;
      bridge.setState('darkMode', val);
      bridge.emit('darkMode:change', { from: 'alpine', value: val });
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('darkMode', JSON.stringify(val));
      }
    },
  });

  bridge.subscribe<number>('count', (val) => {
    store.count = val;
  });

  bridge.subscribe<string>('message', (val) => {
    store.message = val;
  });

  bridge.subscribe<boolean>('sidebarToggle', (val) => {
    store.sidebarToggle = val;
  });

  bridge.subscribe<boolean>('darkMode', (val) => {
    store.darkMode = val;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('darkMode', JSON.stringify(val));
    }
  });

  /* FUTURE: Alpine slot helpers — bridge.slot.onChange('name', html => {
       Alpine.store('mother')['slot:name'] = html;
     }) enables Alpine x-text="$store.mother['slot:name']" bindings
     for dynamic slot content in Alpine templates. */
}

export function motherEmit(event: string, data?: any) {
  bridge.emit(event, data);
}

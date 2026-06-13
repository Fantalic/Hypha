import type { Alpine as AlpineType } from 'alpinejs';
import bridge from './bridge';

export function initMotherApp(Alpine: AlpineType) {
  const store = Alpine.reactive({ count: 0, message: '' });

  bridge.setState('count', store.count);
  bridge.setState('message', store.message);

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
  });

  bridge.subscribe<number>('count', (val) => {
    store.count = val;
  });

  bridge.subscribe<string>('message', (val) => {
    store.message = val;
  });
}

export function motherEmit(event: string, data?: any) {
  bridge.emit(event, data);
}

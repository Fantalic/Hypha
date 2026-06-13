export type Listener = (data: any) => void;
export type Unsubscribe = () => void;

export interface MotherBridge {
  getState<T>(key: string): T;
  setState<T>(key: string, value: T): void;
  subscribe<T>(key: string, fn: (value: T) => void): Unsubscribe;
  emit(event: string, data?: any): void;
  on(event: string, fn: Listener): Unsubscribe;
}

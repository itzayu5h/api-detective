export const analyzeStore = {
  result: null as any,
  isLoading: false as boolean,
  listeners: new Set<() => void>(),

  setResult(newResult: any) {
    this.result = newResult;
    this.notify();
  },

  setIsLoading(loading: boolean) {
    this.isLoading = loading;
    this.notify();
  },

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },

  notify() {
    this.listeners.forEach((l) => l());
  }
};

// Global type declarations for window objects

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    va: (action: string, event: string, data?: Record<string, unknown>) => void;
    Goaffpro: {
      (...args: unknown[]): void;
      q?: unknown[][];
    };
  }
}

export {};
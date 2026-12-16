// jest-dom adds custom matchers for asserting on DOM nodes, e.g.
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
// The /vitest entry extends Vitest's `expect` and its types in one go.
import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Browser-only polyfills; skipped for tests that run in the node environment.
if (typeof window !== 'undefined') {
  await import('matchmedia-polyfill');

  // jsdom lacks these browser APIs, which Radix primitives (behind the
  // shadcn/ui components) call when menus, popovers and dialogs open.
  window.ResizeObserver ??= class ResizeObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  };

  const elementProto = window.Element.prototype;
  elementProto.hasPointerCapture ??= vi.fn(() => false);
  elementProto.setPointerCapture ??= vi.fn();
  elementProto.releasePointerCapture ??= vi.fn();
  elementProto.scrollIntoView ??= vi.fn();
}

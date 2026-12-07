// jest-dom adds custom matchers for asserting on DOM nodes, e.g.
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
// The /vitest entry extends Vitest's `expect` and its types in one go.
import '@testing-library/jest-dom/vitest';

// Browser-only polyfill; skipped for tests that run in the node environment.
if (typeof window !== 'undefined') {
  await import('matchmedia-polyfill');
}

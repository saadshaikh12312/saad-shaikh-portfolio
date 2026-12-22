import { useSyncExternalStore } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';

function subscribe(callback) {
  const mediaQuery = window.matchMedia(motionQuery);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getSnapshot() {
  return window.matchMedia(motionQuery).matches;
}

function getServerSnapshot() {
  return false;
}

/** Detect reduced motion consistently during static rendering and hydration. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

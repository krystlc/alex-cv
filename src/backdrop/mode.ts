import { createContext, useSyncExternalStore } from 'react';

/** `static`: nothing moves. `css`: the HTML drawings move. `r3f`: a canvas replaces them. */
export type Mode = 'static' | 'css' | 'r3f';

/** SPEC MODE is on: the HTML drawings show each brush line as one thin line. */
export const SpecMode = createContext(false);

const SLOW_KEY = 'backdrop-slow';
const queries = ['(prefers-reduced-motion: reduce)', '(pointer: coarse)', '(max-width: 767.98px)'];
const listeners = new Set<() => void>();

let slow: boolean | undefined;
let webgl2: boolean | undefined;

function isSlow() {
  if (slow !== undefined) return slow;
  try {
    slow = sessionStorage.getItem(SLOW_KEY) !== null;
  } catch {
    slow = false; // Storage can be blocked; the choice then lasts until a reload.
  }
  return slow;
}

/** Gives up on the canvas for the rest of the visit. */
export function preferCss() {
  slow = true;
  try {
    sessionStorage.setItem(SLOW_KEY, '1');
  } catch {
    // See isSlow.
  }
  listeners.forEach((notify) => notify());
}

function hasWebGL2() {
  if (webgl2 === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    webgl2 = gl !== null;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return webgl2;
}

/** Chromium only; other browsers leave these out. */
interface DeviceHints {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function getMode(): Mode {
  const [still, touch, narrow] = queries.map((query) => window.matchMedia(query).matches);
  // A phone on its side is wide, but its screen still has a short edge.
  const phone = touch && (narrow || Math.min(screen.width, screen.height) < 768);
  if (still || phone) return 'static';
  const { deviceMemory = 8, connection, hardwareConcurrency = 8 } = navigator as Navigator & DeviceHints;
  if (connection?.saveData || deviceMemory <= 4 || hardwareConcurrency <= 4) return 'css';
  return isSlow() || !hasWebGL2() ? 'css' : 'r3f';
}

function subscribe(notify: () => void) {
  const lists = queries.map((query) => window.matchMedia(query));
  listeners.add(notify);
  lists.forEach((list) => list.addEventListener('change', notify));
  return () => {
    listeners.delete(notify);
    lists.forEach((list) => list.removeEventListener('change', notify));
  };
}

export const useMode = () => useSyncExternalStore(subscribe, getMode, () => 'static');

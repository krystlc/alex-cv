import { useSyncExternalStore } from 'react';

/*
 * How far the page has sunk: 0m at the top, -40m when #experience reaches the
 * top of the screen and -100m at the end, linear in between.
 */

export interface Depth {
  /** Pixels scrolled from the top of the page. */
  scrollY: number;
  /** Metres, from 0 to -100. */
  metres: number;
}

const LINE = -40;
const FLOOR = -100;

/** `line` and `end` are the scroll positions of -40m and -100m. */
export function depthAt(scrollY: number, line: number, end: number) {
  if (end <= 0 || scrollY <= 0) return 0;
  if (scrollY >= end) return FLOOR;
  if (scrollY < line) return (LINE * scrollY) / line;
  return LINE + ((FLOOR - LINE) * (scrollY - line)) / (end - line);
}

const surface: Depth = { scrollY: 0, metres: 0 };
const listeners = new Set<() => void>();
let current = surface;
let line = 0;
let end = 0;
let stop: (() => void) | undefined;

function read() {
  const { scrollY } = window;
  const metres = depthAt(scrollY, line, end);
  if (scrollY === current.scrollY && metres === current.metres) return;
  current = { scrollY, metres };
  listeners.forEach((notify) => notify());
}

function measure() {
  end = document.documentElement.scrollHeight - window.innerHeight;
  const experience = document.getElementById('experience');
  line = experience ? experience.getBoundingClientRect().top + window.scrollY : end;
  read();
}

function start() {
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', read, { passive: true });
  measure();
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', measure);
    window.removeEventListener('scroll', read);
  };
}

export function subscribeDepth(notify: () => void) {
  listeners.add(notify);
  stop ??= start();
  return () => {
    listeners.delete(notify);
    if (listeners.size > 0) return;
    stop?.();
    stop = undefined;
  };
}

/** The latest reading. It is only kept up to date while someone is subscribed. */
export const getDepth = () => current;

export const useDepth = () => useSyncExternalStore(subscribeDepth, getDepth, () => surface);

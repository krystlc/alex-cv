import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

const TOP = 11;

/** A sheet cut out of paper by hand: wavy above and below, inked all round. */
function outline(w: number, h: number, inset = 0) {
  const wave = (x: number, phase: number, amp: number) =>
    Math.sin(x * 0.014 + phase) * amp + Math.sin(x * 0.033 + phase * 2) * amp * 0.3;
  const step = 12;
  const l = 3 + inset;
  const r = w - 3 - inset;
  const points: string[] = [];
  for (let x = l; x < r; x += step) points.push(`${x},${(TOP + inset + wave(x, 0.6, 7)).toFixed(1)}`);
  for (let y = TOP + inset + 6; y < h - TOP - inset; y += 24) points.push(`${(r + Math.sin(y * 0.021) * 1.8).toFixed(1)},${y}`);
  for (let x = r; x > l; x -= step) points.push(`${x},${(h - TOP - inset + wave(x, 2.4, 7)).toFixed(1)}`);
  for (let y = h - TOP - inset - 6; y > TOP + inset + 6; y -= 24) points.push(`${(l + Math.sin(y * 0.017 + 2) * 1.8).toFixed(1)},${y}`);
  return `M${points.join('L')}Z`;
}

export function Paper({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="paper" ref={ref}>
      {size.w > 0 && (
        <svg className="paper__cut" width={size.w} height={size.h} aria-hidden="true">
          <path className="paper__sheet" d={outline(size.w, size.h)} />
          <path className="paper__line" d={outline(size.w, size.h, 7)} />
        </svg>
      )}
      <div className="paper__body">{children}</div>
    </div>
  );
}

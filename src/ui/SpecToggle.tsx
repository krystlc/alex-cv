import type { ComponentType } from 'react';

export type Overlay = ComponentType<{ onClose: () => void }>;

/** Fetches the overlay on first use. If that fails, the button stays off and can be pressed again. */
export function SpecToggle({ open, onChange }: {
  open: boolean;
  onChange: (overlay: Overlay | null) => void;
}) {
  const press = () => {
    if (open) onChange(null);
    else import('./SpecOverlay').then(({ SpecOverlay }) => onChange(SpecOverlay), () => {});
  };

  return (
    <button className="spec-toggle tech" type="button" aria-pressed={open} onClick={press}>[Spec Mode]</button>
  );
}

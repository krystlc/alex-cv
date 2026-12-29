import { useDepth } from '../state/depth';

/** A sounding line in the open sky; its float sinks with the page. */
export function DepthRail() {
  const { metres } = useDepth();

  return (
    <a className="rail tech tech--depth" href="#about">
      <span>0m / SURFACE</span>
      <span aria-hidden="true">↓</span>
      <span className="sr-only">, continue to About</span>
      <span className="rail__line" aria-hidden="true">
        <span className="rail__float" style={{ top: `${-metres}%` }} />
      </span>
    </a>
  );
}

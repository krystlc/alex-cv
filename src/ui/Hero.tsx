import { Sky } from '../backdrop/Sprites';
import { intro } from '../content/cv';
import { CopyButton } from './CopyButton';
import { DepthRail } from './DepthRail';

export function Hero() {
  return (
    <header id="top" className="hero">
      <Sky />
      <div className="hero__screen">
        <div className="hero__text">
          <p className="hero__status tech"><span aria-hidden="true">•</span> {intro.availability}</p>
          <h1>{intro.name}</h1>
          <p className="hero__thesis">{intro.thesis}</p>
          <p className="hero__stack">{intro.stack}</p>
          <div className="hero__actions">
            <a className="button" href="#systems">Explore Systems</a>
            <CopyButton file="llms.txt" className="button--ghost tech">
              Copy llms.txt <span aria-hidden="true">→</span>
            </CopyButton>
          </div>
        </div>
        <DepthRail />
      </div>
    </header>
  );
}

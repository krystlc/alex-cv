import type { RefCallback } from 'react';
import type { SlideDefinition } from '../content/slides';

type SlideSectionProps = {
  slide: SlideDefinition;
  index: number;
  active: boolean;
  sectionRef: RefCallback<HTMLElement>;
};

export function SlideSection({
  slide,
  index,
  active,
  sectionRef,
}: SlideSectionProps) {
  const titleId = `${slide.id}-title`;

  return (
    <section
      ref={sectionRef}
      id={slide.id}
      className="portfolio-section"
      data-slide={slide.id}
      aria-labelledby={titleId}
      data-active={active ? 'true' : undefined}
    >
      <div className="portfolio-section__inner">
        <div className="portfolio-section__card">
          <p className="portfolio-eyebrow">{slide.content.eyebrow}</p>
          <p className="portfolio-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / 07
          </p>
          <h1 id={titleId}>{slide.content.title}</h1>
          <p className="portfolio-section__body">{slide.content.body}</p>

          {slide.content.bullets && (
            <ul className="portfolio-list">
              {slide.content.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

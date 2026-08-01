import type { SlideDefinition } from '../content/slides';

type SlideNavigationProps = {
  slides: readonly SlideDefinition[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function SlideNavigation({
  slides,
  activeIndex,
  onSelect,
}: SlideNavigationProps) {
  return (
    <nav className="portfolio-navigation" aria-label="CV sections">
      <ol>
        {slides.map((slide, index) => (
          <li key={slide.id}>
            <button
              type="button"
              className={index === activeIndex ? 'is-active' : undefined}
              aria-current={index === activeIndex ? 'step' : undefined}
              aria-label={`Go to ${slide.navLabel}`}
              onClick={() => onSelect(index)}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="portfolio-navigation__label">{slide.navLabel}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

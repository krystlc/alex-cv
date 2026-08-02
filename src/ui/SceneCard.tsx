import type { SceneCardDefinition } from '../content/scenes';

interface SceneCardProps {
  card: SceneCardDefinition;
  onClose: () => void;
}

export function SceneCard({ card, onClose }: SceneCardProps) {
  return (
    <div
      className="scene-card-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="scene-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="scene-card-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="scene-card__close" type="button" onClick={onClose}>
          Close <span aria-hidden="true">×</span>
        </button>
        <p className="scene-card__eyebrow">{card.eyebrow}</p>
        <h2 id="scene-card-title">{card.title}</h2>
        <p>{card.body}</p>
        {card.detail && <p className="scene-card__detail">{card.detail}</p>}
      </section>
    </div>
  );
}

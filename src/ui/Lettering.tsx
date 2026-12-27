/**
 * Title letters set by hand: each one sits slightly off the line. They are
 * drawn by CSS, so the text itself appears only once in the document.
 */
const TILT = [-3, 2, -1, 3, -2, 1.5, -2.5, 2.5];
const DROP = [0, 0.035, -0.025, 0.02, -0.035, 0.015];

export function Lettering({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="lettering" aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span className="lettering__word" key={w}>
            {[...word].map((letter, i) => (
              <span
                key={i}
                data-letter={letter}
                style={{
                  transform: `translateY(${DROP[(i + w * 2) % DROP.length]}em) rotate(${TILT[(i + w * 3) % TILT.length]}deg)`,
                }}
              />
            ))}
          </span>
        ))}
      </span>
    </>
  );
}

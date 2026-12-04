import { useId, useRef } from 'react';
import { useReveal } from '../../hooks/useMotion';

export function Scene({ id, className, art, children }) {
  const scope = useRef(null);
  const heading = useId();
  useReveal(scope);
  return (
    <section ref={scope} id={id} className={`scene ${className}`} aria-labelledby={heading}>
      {art}
      <div className="scene-body">{children(heading)}</div>
    </section>
  );
}

export function ChapterHeading({ id, title, accent, kicker }) {
  return (
    <header className="chapter-heading" data-reveal>
      {kicker && <p className="eyebrow" data-line>{kicker}</p>}
      <h2 id={id} tabIndex={-1} data-line>{title}{accent && <><br /><em>{accent}</em></>}</h2>
    </header>
  );
}

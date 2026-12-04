import { useId, useRef, useState } from 'react';
import { useMotion } from '../../hooks/useMotion';
import { gsap } from '../../animations/gsap';

export default function Surprise({ label, message, children, className = '' }) {
  const [open, setOpen] = useState(false);
  const target = useRef(null);
  const id = useId();
  useMotion(target, () => {
    if (open) gsap.from(target.current, { opacity: 0, y: 6, scale: 0.96, duration: 0.26 });
  }, [open]);
  return (
    <div className={`surprise ${className}`}>
      <button type="button" className="icon-button surprise-button" aria-label={label} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{children}</button>
      <span ref={target} id={id} className="surprise-note" role="status" hidden={!open}>{open ? message : ''}</span>
    </div>
  );
}

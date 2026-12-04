import { useRef } from 'react';
import { gsap } from '../../animations/gsap';
import { useMotion } from '../../hooks/useMotion';

export default function Burst({ run, mode = 'petals' }) {
  const scope = useRef(null);
  const count = mode === 'birthday' ? 32 : 16;
  useMotion(scope, () => {
    if (!run) return;
    const timeline = gsap.timeline();
    timeline.fromTo('.burst-bit', { x: 0, y: 0, rotation: 0, opacity: 0 }, {
      x: (index) => Math.cos(index * 2.39996) * (54 + (index * 29) % 114),
      y: (index) => Math.sin(index * 2.39996) * (65 + (index * 19) % 108),
      rotation: (index) => 80 + index * 19,
      opacity: 1, duration: 0.8, stagger: 0.014, ease: 'power3.out',
    }).to('.burst-bit', {
      y: '+=94', rotation: '+=100', opacity: 0, duration: 0.87, stagger: 0.009, ease: 'sine.in',
    }, '>-0.25');
    if (mode === 'birthday') {
      timeline.fromTo('.firework', { scale: 0.14, opacity: 0 }, { scale: 1.2, opacity: 0.65, duration: 0.48, stagger: 0.17 }, 0.12)
        .to('.firework', { opacity: 0, scale: 1.46, duration: 0.58, stagger: 0.12 }, 0.52);
    }
  }, [run]);

  return (
    <div ref={scope} className="burst" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i className={`burst-bit ${mode === 'birthday' && index % 3 === 0 ? 'confetti-bit' : ''}`} key={index}>
          {mode === 'hearts' ? '♡' : index % 5 === 0 ? '✦' : ''}
        </i>
      ))}
      {mode === 'birthday' && [0, 1].map((index) => (
        <svg key={index} className="firework" viewBox="-50 -50 100 100">
          {Array.from({ length: 10 }, (_, angle) => <path key={angle} d="M0 -19V-40" transform={`rotate(${angle * 36})`} />)}
        </svg>
      ))}
    </div>
  );
}

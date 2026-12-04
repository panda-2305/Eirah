import { useId, useRef } from 'react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig } from '../../config/birthdayConfig';
import { ambient, useMotion } from '../../hooks/useMotion';

const petals = [-75, -39, 0, 39, 75, 120];
const positions = [[52, 68, 1], [26, 88, 0.73], [79, 98, 0.77]];

export default function Bloom({ open, animate = false }) {
  const root = useRef(null);
  const id = useId();
  useMotion(root, () => {
    if (animate && open) {
      gsap.from('.bloom-petal', { scale: 0.24, opacity: 0.15, transformOrigin: '50% 90%', stagger: 0.035, duration: 0.72, ease: 'back.out(1.1)' });
    }
    if (animate && birthdayConfig.animation.ambient) {
      ambient(root.current, gsap.to('.bloom-plant', { rotation: open ? 2 : 4, transformOrigin: '50% 95%', duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true }));
    }
  }, [open, animate]);

  return (
    <svg ref={root} viewBox="0 0 105 150" aria-hidden="true" className="bloom-svg">
      <defs>
        <linearGradient id={id + '-petal'} x2="0.2" y2="1">
          <stop stopColor="#fff9f3" /><stop offset=".58" stopColor="#f5afbd" /><stop offset="1" stopColor="#a1637c" />
        </linearGradient>
        <linearGradient id={id + '-green'}>
          <stop stopColor="#43564d" /><stop offset="1" stopColor="#a09673" />
        </linearGradient>
      </defs>
      <g className="bloom-plant">
        <path d="M61 146Q48 105 52 63M57 135Q43 109 26 89M58 132Q66 109 79 98" fill="none" stroke={`url(#${id}-green)`} strokeWidth="1.2" />
        <path d="M58 132Q55 111 33 108Q36 127 58 132M59 139Q64 119 86 114Q79 135 59 139M52 113Q53 97 65 89Q67 104 52 113" fill={`url(#${id}-green)`} />
        {positions.map(([x, y, scale], index) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
            {open ? petals.map((angle) => (
              <g key={angle} transform={`rotate(${angle + index * 10})`}>
                <path className="bloom-petal" d="M0 1C-11-8-10-21-1-31C7-27 11-14 0 1Z" fill={`url(#${id}-petal)`} stroke="#fff1de" strokeWidth=".25" />
              </g>
            )) : <path d="M0 1C-11-6-7-22 3-31C10-20 11-8 0 1Z" fill={`url(#${id}-petal)`} />}
            {open && <g fill="#e8c49a"><circle r="2.7" /><circle cx="4" cy="-4" r="1" /><circle cx="-5" cy="-4" r="1" /></g>}
          </g>
        ))}
      </g>
    </svg>
  );
}

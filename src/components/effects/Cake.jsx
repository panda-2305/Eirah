import { useRef } from 'react';
import { gsap } from '../../animations/gsap';
import { useAmbient } from '../../hooks/useMotion';

export default function Cake({ lit, onCandle }) {
  const fire = useRef(null);
  useAmbient(fire, () => lit ? gsap.to('.candle-fire', {
    scaleX: 0.84, scaleY: 1.12, rotation: 4, transformOrigin: '50% 90%', yoyo: true, repeat: -1, duration: 0.34, paused: true, ease: 'sine.inOut',
  }) : null, [lit]);

  return (
    <div className="cake-art" ref={fire}>
      <svg viewBox="0 0 270 235" aria-hidden="true">
        <defs>
          <linearGradient id="cake-body" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#f6d1bf" /><stop offset="1" stopColor="#b9707d" />
          </linearGradient>
          <linearGradient id="cake-frosting" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#fff1de" /><stop offset="1" stopColor="#eab3ac" />
          </linearGradient>
          <radialGradient id="cake-glow"><stop stopColor="#f8a868" stopOpacity=".56" /><stop offset="1" stopColor="#f8a868" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="135" cy="207" rx="91" ry="18" fill="#623e60" opacity=".52" />
        <path d="M53 189h164v8c0 19-164 19-164 0Z" fill="#866379" stroke="#e8c49a" strokeWidth=".6" />
        <ellipse cx="135" cy="189" rx="82" ry="14" fill="#f4d8b9" />
        <path d="M69 137h132v49c0 24-132 24-132 0Z" fill="url(#cake-body)" stroke="#f5bbb1" strokeWidth=".8" />
        <path d="M69 160c0 20 132 20 132 0v7c0 20-132 20-132 0Z" fill="#ffede3" opacity=".74" />
        <path d="M69 131h132v20c-8 5-9-4-15-3s-6 10-10 9c-7 0-7-9-12-7-5 1-4 9-10 9-5 0-9-7-14-6-7 1-9 11-15 8s-6-9-12-9c-7 0-8 9-14 7s-4-10-10-12c-8-2-13 3-20-1Z" fill="url(#cake-frosting)" />
        <ellipse cx="135" cy="131" rx="66" ry="17" fill="#fff0dc" stroke="#deb4a8" strokeWidth=".8" />
        <g fill="none" stroke="#b97b82" strokeWidth="1" opacity=".68"><path d="M99 130q13-10 25-5m49 8q-11 7-28 5m-41 44q25 7 49 5" /></g>
        <g fill="#b9707d"><circle cx="83" cy="133" r="1.6" /><circle cx="112" cy="140" r="1.7" /><circle cx="155" cy="127" r="1.3" /><circle cx="178" cy="132" r="1.8" /></g>
        <path d="M127 83h15v46c0 7-15 7-15 0Z" fill="#ec9da9" stroke="#fff1de" strokeWidth="1" />
        <path d="m127 91 15 10m-15 1 15 10m-15 1 15 10" stroke="#fff1de" strokeWidth="1.6" />
        <path d="M134 86v-9" stroke="#4b302e" strokeWidth="1.5" />
        <g className="candle-fire" opacity={lit ? 1 : 0}>
          <ellipse cx="134" cy="63" rx="41" ry="46" fill="url(#cake-glow)" />
          <path d="M134 81c-21 0-6-22 2-35-2 16 14 21 8 31-2 3-6 4-10 4Z" fill="#edaa74" />
          <path d="M134 80c-7 0-5-7 1-15 0 7 7 7 4 12-1 2-2 3-5 3Z" fill="#fff8d5" />
        </g>
      </svg>
      {lit && <button className="candle-hit" type="button" onClick={onCandle} aria-label="Blow out the candle" />}
    </div>
  );
}

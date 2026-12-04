import { useRef } from 'react';
import { gsap } from '../../animations/gsap';
import { useAmbient } from '../../hooks/useMotion';
import { assetPath } from '../../utils/assets';

export default function NightSky({ ocean = false, shooting = false }) {
  const scope = useRef(null);
  useAmbient(scope, () => shooting ? gsap.timeline({ paused: true, repeat: -1, repeatDelay: 5.2, delay: 1.5 })
    .fromTo('.shooting-star', { x: 0, y: 0, opacity: 0 }, { x: -88, y: 55, opacity: 0.85, duration: 0.48 })
    .to('.shooting-star', { x: -150, y: 93, opacity: 0, duration: 0.32 }) : null);
  return (
    <>
      {ocean && <div className="ocean-art" data-parallax aria-hidden="true"><img src={assetPath('backgrounds/moonlit-ocean.webp')} alt="" fetchPriority={shooting ? 'high' : 'auto'} /></div>}
      <div ref={scope} className={`night-sky ${ocean ? 'over-ocean' : ''}`} aria-hidden="true">
        {shooting && <i className="shooting-star" />}
      </div>
    </>
  );
}

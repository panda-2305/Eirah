import { useRef } from 'react';
import { Heart, Sparkle } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useMotion } from '../../hooks/useMotion';
import NightSky from '../effects/NightSky';
import Surprise from '../common/Surprise';

export default function IntroScreen({ onEnter, entering, buttonRef }) {
  const scope = useRef(null);
  useMotion(scope, () => {
    gsap.from('.intro-reveal', { y: 15, opacity: 0, duration: 0.95, stagger: 0.13, ease: 'power2.out' });
  });

  return (
    <section ref={scope} className={`scene intro ${entering ? 'intro-leaving' : ''}`} aria-labelledby="cover-title">
      <NightSky ocean shooting />
      <div className="intro-imprint intro-reveal"><span /><Sparkle size={15} aria-hidden="true" /><span /></div>
      <Surprise label="Tap the star for a note" message={config.hidden.star} className="intro-star"><Sparkle size={17} aria-hidden="true" /></Surprise>
      <div className="intro-copy">
        <p className="eyebrow intro-reveal">A birthday story</p>
        <h1 id="cover-title" className="intro-reveal">For <em>{config.name}<span>.</span></em></h1>
        <div className="intro-dedication intro-reveal">{config.messages.intro.map((line) => <p key={line}>{line}</p>)}</div>
        <button ref={buttonRef} type="button" className="pill primary intro-reveal" onClick={onEnter} disabled={entering}>
          For {config.name} <Heart size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="intro-footer" aria-hidden="true">{config.locations.from.name} <span>✦</span> {config.locations.to.name}</div>
    </section>
  );
}

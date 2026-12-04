import { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { canAnimate, useMotion } from '../../hooks/useMotion';
import { ChapterHeading, Scene } from '../common/Scene';
import NightSky from '../effects/NightSky';
import Burst from '../effects/Burst';
import Cake from '../effects/Cake';

function Celebration({ heading }) {
  const scope = useRef(null);
  const after = useRef(null);
  const [lit, setLit] = useState(true);
  useMotion(scope, () => {
    gsap.from('.celebrate-in', { opacity: 0, scale: 0.93, y: 13, duration: 0.75, stagger: 0.13, ease: 'power2.out' });
  });
  useEffect(() => {
    scope.current.querySelector('h2')?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!lit) after.current?.focus({ preventScroll: true });
  }, [lit]);

  return (
    <div ref={scope} className="celebration">
      <Sparkles className="celebrate-in birthday-sparkles" size={27} strokeWidth={1.1} aria-hidden="true" />
      <header className="celebrate-in">
        <h2 id={heading} tabIndex={-1}>Happy Birthday,<br /><em>{config.name} ♡</em></h2>
      </header>
      <div className="celebrate-in"><Cake lit={lit} onCandle={() => setLit(false)} /></div>
      <Burst run mode="birthday" />
      <p className="story-copy celebrate-in">{config.messages.birthday}</p>
      {lit
        ? <button className="text-button" type="button" onClick={() => setLit(false)}>Blow out the candle</button>
        : <p className="inline-note candle-note" ref={after} role="status" tabIndex={-1}>{config.messages.candle}</p>}
    </div>
  );
}

function BirthdayStage({ heading }) {
  const digit = useRef(null);
  const [count, setCount] = useState(null);
  const [active, setActive] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!active) return;
    digit.current?.focus({ preventScroll: true });
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: () => setShow(true) });
      for (const [index, number] of [3, 2, 1].entries()) {
        timeline.call(setCount, [number], index * 0.77);
        if (canAnimate()) {
          timeline.fromTo(digit.current, { opacity: 0.2, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.37, immediateRender: false, ease: 'power2.out' }, index * 0.77);
        }
      }
      timeline.to({}, { duration: 0.77 }, 1.54);
    });
    return () => context.revert();
  }, [active]);

  if (show) return <Celebration heading={heading} />;
  return <>
    <ChapterHeading id={heading} title="Close your eyes." accent="Make a wish." />
    <div className="wish-orb" aria-hidden="true"><span /><Sparkles size={52} strokeWidth={0.8} /></div>
    {active
      ? <p className="countdown" ref={digit} role="status" aria-atomic="true" tabIndex={-1}>{count ?? 3}</p>
      : <button className="pill primary" type="button" onClick={() => setActive(true)}>Make a wish <Heart size={17} aria-hidden="true" /></button>}
  </>;
}

export default function BirthdayReveal() {
  return <Scene id="birthday" className="birthday" art={<NightSky />}>{(heading) => <BirthdayStage heading={heading} />}</Scene>;
}

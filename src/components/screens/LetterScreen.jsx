import { useId, useRef, useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useMotion } from '../../hooks/useMotion';
import { ChapterHeading, Scene } from '../common/Scene';
import Bloom from '../effects/Bloom';

export default function LetterScreen() {
  const [open, setOpen] = useState(false);
  const scope = useRef(null);
  const id = useId();
  useMotion(scope, () => {
    if (!open) return;
    gsap.timeline()
      .fromTo('.envelope-flap', { rotationX: 0 }, { rotationX: -112, duration: 0.34, ease: 'power2.out' })
      .fromTo('.envelope-paper', { y: 5 }, { y: -43, duration: 0.42, ease: 'power2.out' }, '-=0.14')
      .from('.letter-paper', { opacity: 0, y: 25, duration: 0.38, ease: 'power2.out' }, '-=0.12')
      .from('.letter-copy', { opacity: 0, y: 7, duration: 0.27, stagger: { amount: 0.24 } }, '-=0.18');
  }, [open]);

  const { letter } = config;
  return (
    <Scene id="letter" className="letter">
      {(heading) => <>
        <ChapterHeading id={heading} kicker="One last thing…" title="A letter" accent="for you." />
        <div className={`letter-stage ${open ? 'letter-open' : ''}`} ref={scope}>
          <div className="envelope" aria-hidden="true">
            <div className="envelope-lily"><Bloom open /></div>
            <div className="envelope-back" />
            <div className="envelope-paper">For {config.name} ♡</div>
            <div className="envelope-front" />
            <div className="envelope-flap" />
            {!open && <span className="wax-seal"><Heart size={19} strokeWidth={1.35} /></span>}
          </div>
          <button className="pill outline" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {open ? 'Close my letter' : 'Open my letter'} <MailOpen size={17} aria-hidden="true" />
          </button>
          <article className="letter-paper" id={id} aria-label="Birthday letter" hidden={!open}>
            <p className="paper-greeting letter-copy">{letter.greeting}</p>
            {letter.paragraphs.map((paragraph, index) => <p key={index} className="letter-copy">{paragraph}</p>)}
            <footer className="letter-copy">{letter.closing}<span>{letter.signature}</span></footer>
          </article>
        </div>
      </>}
    </Scene>
  );
}

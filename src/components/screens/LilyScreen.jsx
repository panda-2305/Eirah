import { useId, useRef, useState } from 'react';
import { Flower2, Sparkles } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useMotion } from '../../hooks/useMotion';
import { assetPath } from '../../utils/assets';
import { ChapterHeading, Scene } from '../common/Scene';
import Surprise from '../common/Surprise';
import Bloom from '../effects/Bloom';
import Burst from '../effects/Burst';

export default function LilyScreen() {
  const [open, setOpen] = useState(false);
  const art = useRef(null);
  const message = useId();
  useMotion(art, () => {
    if (open) {
      gsap.timeline()
        .fromTo('.bouquet-image', { opacity: 0, scale: 1.13, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 1.05, ease: 'power2.out' })
        .from('.flower-note', { opacity: 0, y: 4, duration: 0.4 }, '-=0.45');
    }
  }, [open]);

  return (
    <Scene id="lilies" className="lilies">
      {(heading) => <>
        <ChapterHeading id={heading} title="Lilies for" accent={config.name + '.'} />
        <p className="story-copy" data-reveal>{config.messages.lilies.before}</p>
        <div className={`bouquet ${open ? 'is-open' : ''}`} ref={art}>
          <img className="bouquet-image" src={assetPath('lilies/bouquet.webp')} width="820" height="1230" loading="lazy" alt={open ? 'A bouquet of ivory and blush-pink lilies' : ''} aria-hidden={!open} />
          <div className="bloom-stage"><Bloom open={open} animate /></div>
          <Burst run={open} />
          {open && <Surprise label="Tap the lily for a compliment" message={config.hidden.lily} className="flower-note"><Flower2 size={18} aria-hidden="true" /></Surprise>}
        </div>
        <button type="button" className="pill primary" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={message}>
          {open ? 'Close bouquet' : 'Tap to bloom'} <Sparkles size={17} aria-hidden="true" />
        </button>
        <p id={message} className="script bloom-message" role="status" hidden={!open}>{open ? config.messages.lilies.after : ''}</p>
      </>}
    </Scene>
  );
}

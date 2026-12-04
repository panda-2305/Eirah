import { useId, useRef, useState } from 'react';
import { ChevronDown, Heart } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useMotion } from '../../hooks/useMotion';
import { ChapterHeading, Scene } from '../common/Scene';
import Bloom from '../effects/Bloom';

function Reason({ text, index }) {
  const [open, setOpen] = useState(false);
  const scope = useRef(null);
  const id = useId();
  useMotion(scope, () => {
    if (open) gsap.from('.reason-copy', { opacity: 0, y: 6, duration: 0.34, ease: 'power2.out' });
  }, [open]);

  return (
    <div className="reason-card" ref={scope} data-reveal>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Heart size={17} aria-hidden="true" /><span>A little reason</span><span className="sr-only"> {index + 1}</span><ChevronDown size={16} aria-hidden="true" />
      </button>
      <p id={id} className="reason-copy" hidden={!open}>{text}</p>
    </div>
  );
}

export default function LoveReasonsScreen() {
  return (
    <Scene id="reasons" className="reasons" art={<div className="reasons-bloom" aria-hidden="true"><Bloom open /></div>}>
      {(heading) => <>
        <ChapterHeading id={heading} title="Things I love" accent="about you." />
        <div className="reason-list">
          {config.reasons.map((reason, index) => <Reason key={reason.id} text={reason.text} index={index} />)}
        </div>
      </>}
    </Scene>
  );
}

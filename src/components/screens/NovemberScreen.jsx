import { useRef } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useAmbient } from '../../hooks/useMotion';
import { Scene } from '../common/Scene';
import Bloom from '../effects/Bloom';

function ChatMotif() {
  const scope = useRef(null);
  useAmbient(scope, () => gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.05 })
    .to('.typing-dot', { y: -4, opacity: 1, duration: 0.22, yoyo: true, repeat: 1, stagger: 0.13 })
    .to('.chat-heart', { scale: 1.13, duration: 0.24, yoyo: true, repeat: 1 }, '-=0.1')
    .to('.chat-bubble', { y: -4, duration: 0.44, repeat: 1, yoyo: true, stagger: 0.17, ease: 'sine.inOut' }, 0));

  return (
    <div ref={scope} className="chat-motif" aria-hidden="true">
      <div className="chat-bubble first"><i className="typing-dot" /><i className="typing-dot" /><i className="typing-dot" /></div>
      <svg className="chat-line" viewBox="0 0 200 100"><path d="M30 28Q77 76 106 49T179 74" fill="none" stroke="currentColor" strokeDasharray="2 5" /></svg>
      <Heart className="chat-heart" size={23} strokeWidth={1.3} />
      <div className="chat-bubble second"><MessageCircle size={21} strokeWidth={1.25} /></div>
    </div>
  );
}

export default function NovemberScreen() {
  const { day, month } = config.relationshipStart;
  return (
    <Scene id="november" className="november" art={<div className="november-bloom" aria-hidden="true"><Bloom open animate /></div>}>
      {(heading) => <>
        <header className="chapter-heading" data-reveal>
          <p className="eyebrow" data-line>Where everything started</p>
          <h2 id={heading} tabIndex={-1} className="november-date" data-line>{day}<span className="date-separator"> · </span><em>{month.toUpperCase()}</em></h2>
        </header>
        <div data-reveal><ChatMotif /></div>
        <div className="story-copy" data-reveal>
          <p className="lead" data-line>{config.messages.november[0]}</p>
          <p data-line>{config.messages.november[1]}</p>
        </div>
      </>}
    </Scene>
  );
}

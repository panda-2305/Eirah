import { useId, useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { Scene } from '../common/Scene';
import NightSky from '../effects/NightSky';
import Burst from '../effects/Burst';

export default function FinalScreen({ replay }) {
  const [loves, setLoves] = useState(0);
  const message = useId();
  const { from, to } = config.locations;
  return (
    <Scene id="finale" className="finale" art={<NightSky ocean />}>
      {(heading) => <>
        <div className="final-title" data-reveal>
          <h2 id={heading} tabIndex={-1} data-line><em>{config.name},</em></h2>
          <p className="story-copy" data-line>{config.messages.final[0]}</p>
          <p className="final-you" data-line>{config.messages.final[1]}</p>
        </div>
        <p className="places" data-reveal>{from.name} <Heart size={13} aria-hidden="true" /> {to.name}</p>
        <p className="final-line" data-reveal>{config.messages.final[2]}</p>
        <div className="final-gesture">
          <button className="pill primary" type="button" aria-controls={message} aria-expanded={loves > 0} onClick={() => setLoves((number) => number + 1)}>
            I love you <Heart size={17} aria-hidden="true" />
          </button>
          <Burst run={loves} mode="hearts" />
        </div>
        <p className="inline-note final-note" id={message} role="status" hidden={!loves}>{loves === 1 ? config.messages.love : loves > 1 ? config.hidden.heart : ''}</p>
        <button className="text-button replay" type="button" onClick={replay}><RotateCcw size={14} aria-hidden="true" /> Replay the story</button>
      </>}
    </Scene>
  );
}

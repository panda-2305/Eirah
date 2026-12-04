import { Heart } from 'lucide-react';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { Scene } from '../common/Scene';
import NightSky from '../effects/NightSky';

export default function WishScreen() {
  return (
    <Scene id="wish" className="wish" art={<NightSky />}>
      {(heading) => <>
        <p className="eyebrow" data-reveal>If I could be there today</p>
        <div className="wish-copy" data-reveal>
          {config.messages.wish.map((line, index) => index === 0
            ? <h2 id={heading} key={line} tabIndex={-1} data-line>{line}</h2>
            : <p key={line} data-line>{line}</p>)}
        </div>
        <Heart size={22} className="wish-heart" aria-hidden="true" />
      </>}
    </Scene>
  );
}

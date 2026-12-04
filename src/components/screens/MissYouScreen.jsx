import { useId, useRef, useState } from 'react';
import { Moon } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { localClock, useClock } from '../../hooks/useClock';
import { useMotion } from '../../hooks/useMotion';
import { assetPath } from '../../utils/assets';
import { ChapterHeading, Scene } from '../common/Scene';

const clockLocations = [
  { location: config.locations.from, scene: 'bangalore.svg', offset: '+05:30' },
  { location: config.locations.to, scene: 'maldives.svg', offset: '+05:00' },
].map((city) => ({ ...city, format: localClock(city.location.timeZone) }));

function NightClocks() {
  const now = useClock();
  return (
    <div className="night-clocks" data-reveal>
      {clockLocations.map(({ location, format, scene, offset }) => {
        const time = format.format(now);
        return (
          <div className="clock-card" key={location.name} data-line>
            <img src={assetPath(`backgrounds/${scene}`)} alt="" width="150" height="138" loading="lazy" />
            <div className="clock-readout">
              <p>{location.name}</p>
              <time dateTime={time + offset} aria-label={`Current local time in ${location.name}: ${time}`}>{time}</time>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function MissYouScreen() {
  const [open, setOpen] = useState(false);
  const note = useRef(null);
  const id = useId();
  useMotion(note, () => {
    if (open) gsap.from(note.current, { opacity: 0, y: 8, duration: 0.48, ease: 'power2.out' });
  }, [open]);

  return (
    <Scene id="miss-you" className="miss-you">
      {(heading) => <>
        <ChapterHeading id={heading} title="When I" accent="miss you." />
        <NightClocks />
        <div className="story-copy" data-reveal>
          {config.messages.sameSky.map((line) => <p key={line} data-line>{line}</p>)}
        </div>
        <div className="miss-action">
          <button className="pill outline" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            Open when you miss me <Moon size={16} aria-hidden="true" />
          </button>
          <p ref={note} id={id} className="inline-note" role="status" hidden={!open}>{open ? config.messages.missYou : ''}</p>
        </div>
      </>}
    </Scene>
  );
}

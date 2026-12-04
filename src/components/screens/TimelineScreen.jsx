import { Heart } from 'lucide-react';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { ChapterHeading, Scene } from '../common/Scene';
import Bloom from '../effects/Bloom';

export default function TimelineScreen() {
  return (
    <Scene id="timeline" className="timeline" art={<div className="timeline-flower" aria-hidden="true"><Bloom open /></div>}>
      {(heading) => <>
        <ChapterHeading id={heading} title="Then you" accent="happened." />
        <ol className="timeline-list">
          {config.timeline.map((entry) => (
            <li key={entry.id}>
              <span className="timeline-pin"><Heart size={15} aria-hidden="true" /></span>
              <div className="timeline-entry" data-reveal>
                <p className="eyebrow" data-line>{entry.date}</p>
                <p className="lead" data-line>{entry.title}</p>
              </div>
            </li>
          ))}
        </ol>
      </>}
    </Scene>
  );
}

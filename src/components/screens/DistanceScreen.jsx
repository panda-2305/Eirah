import { useRef } from 'react';
import { Heart, Navigation } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { useAmbient } from '../../hooks/useMotion';
import { assetPath } from '../../utils/assets';
import { mapFrame, project, straightLineKm } from '../../utils/geography';
import { ChapterHeading, Scene } from '../common/Scene';
import Surprise from '../common/Surprise';

const { from, to } = config.locations;
const start = project(from);
const end = project(to);
const routePath = `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
const distance = new Intl.NumberFormat('en-IN').format(Math.round(straightLineKm(from, to)));

function RouteMap() {
  const scope = useRef(null);
  const route = useRef(null);
  const traveler = useRef(null);

  useAmbient(scope, () => {
    const path = route.current;
    const length = path.getTotalLength();
    const progress = { value: 0 };
    const position = () => {
      const point = path.getPointAtLength(length * progress.value);
      traveler.current?.setAttribute('transform', `translate(${point.x} ${point.y})`);
    };
    return gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 })
      .fromTo(path, { strokeDashoffset: 18 }, { strokeDashoffset: 0, duration: 4.4, ease: 'none' }, 0)
      .to(progress, { value: 1, duration: 4.4, onUpdate: position, ease: 'sine.inOut' }, 0)
      .to('.map-dot', { scale: 1.28, duration: 0.82, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.08)
      .fromTo(traveler.current, { opacity: 0 }, { opacity: 1, duration: 0.42 }, 0)
      .to(traveler.current, { opacity: 0, duration: 0.42 }, 3.98);
  });

  const markers = [[from, start, config.hidden.from], [to, end, config.hidden.to]];
  return (
    <div ref={scope} className="route-map">
      <img src={assetPath('maps/indian-ocean.svg')} alt={`North-up map of southern India and Sri Lanka. The route runs from ${from.name} southeast to ${to.reference}.`} width={mapFrame.width} height={mapFrame.height} loading="lazy" />
      <svg className="map-overlay" viewBox={`0 0 ${mapFrame.width} ${mapFrame.height}`} aria-hidden="true">
        <text x="190" y="58">INDIA</text>
        <text x="288" y="290">SRI LANKA</text>
        <text x="34" y="376" className="ocean-label">I N D I A N  O C E A N</text>
        <path className="route-shadow" d={routePath} />
        <path className="route-line" ref={route} d={routePath} />
        <text x={start.x + 14} y={start.y - 7}>{from.name}</text>
        <text x={end.x - 14} y={end.y + 3} textAnchor="end">{to.reference}</text>
        <g ref={traveler} transform={`translate(${start.x} ${start.y})`} className="map-traveler">
          <path d="M0 4S-6 0-6-3A3.2 3.2 0 0 1 0-4 3.2 3.2 0 0 1 6-3C6 0 0 4 0 4Z" />
        </g>
      </svg>
      <div className="map-north" aria-hidden="true"><Navigation size={15} />N</div>
      {markers.map(([location, point, note]) => (
        <div key={location.name} className="map-pin" style={{ left: `${point.x / mapFrame.width * 100}%`, top: `${point.y / mapFrame.height * 100}%` }}>
          <Surprise label={`Open ${location.name} map note`} message={note}>
            <span className="map-dot" aria-hidden="true" />
          </Surprise>
        </div>
      ))}
    </div>
  );
}

export default function DistanceScreen() {
  return (
    <Scene id="distance" className="distance">
      {(heading) => <>
        <ChapterHeading id={heading} title="The distance" accent="between us." />
        <div className="map-card" data-reveal>
          <RouteMap />
          <div className="map-key">
            <div><b>{from.name}</b><span>Where I am</span></div>
            <Heart size={15} aria-hidden="true" />
            <div><b>{to.name}</b><span>Where you are</span></div>
          </div>
          <p className="distance-note">≈ {distance} km straight-line to {to.reference}</p>
        </div>
        <div className="story-copy" data-reveal>{config.messages.distance.map((message) => <p key={message} data-line>{message}</p>)}</div>
      </>}
    </Scene>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from './animations/gsap';
import { birthdayConfig } from './config/birthdayConfig';
import { useMotion, canAnimate } from './hooks/useMotion';
import { localPath } from './utils/assets';
import BackgroundMusic from './components/music/BackgroundMusic';
import IntroScreen from './components/screens/IntroScreen';
import NovemberScreen from './components/screens/NovemberScreen';
import DistanceScreen from './components/screens/DistanceScreen';
import TimelineScreen from './components/screens/TimelineScreen';
import MemoriesScreen from './components/screens/MemoriesScreen';
import LoveReasonsScreen from './components/screens/LoveReasonsScreen';
import MissYouScreen from './components/screens/MissYouScreen';
import LilyScreen from './components/screens/LilyScreen';
import WishScreen from './components/screens/WishScreen';
import BirthdayReveal from './components/screens/BirthdayReveal';
import LetterScreen from './components/screens/LetterScreen';
import FinalScreen from './components/screens/FinalScreen';

const emptyMedia = { photos: [], audio: [] };

function useMediaInventory() {
  const [media, setMedia] = useState(emptyMedia);
  useEffect(() => {
    const controller = new AbortController();
    fetch(localPath('media-manifest.json'), { signal: controller.signal })
      .then((response) => response.ok ? response.json() : emptyMedia)
      .then((files) => setMedia({
        photos: Array.isArray(files.photos) ? files.photos : [],
        audio: Array.isArray(files.audio) ? files.audio : [],
      }))
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return media;
}

function Story({ photos, replay, player }) {
  const story = useRef(null);
  useMotion(story, () => {
    gsap.fromTo('.story-progress', { scaleX: 0 }, {
      scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
    });
    gsap.from('.chapter-veil', { opacity: 1, duration: 0.53, ease: 'power2.out' });
  });
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    story.current.querySelector('h2')?.focus({ preventScroll: true });
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(story.current);
    const mood = new IntersectionObserver(([entry]) => {
      player.current?.setWishMood(entry.intersectionRatio >= 0.55);
    }, { threshold: 0.55 });
    mood.observe(story.current.querySelector('#wish'));
    return () => {
      mood.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="story" ref={story} aria-label={`A birthday story for ${birthdayConfig.name}`}>
      <div className="progress-track" aria-hidden="true"><div className="story-progress" /></div>
      <div className="chapter-veil" aria-hidden="true" />
      <NovemberScreen />
      <DistanceScreen />
      <TimelineScreen />
      <MemoriesScreen availablePhotos={photos} />
      <LoveReasonsScreen />
      <MissYouScreen />
      <LilyScreen />
      <WishScreen />
      <BirthdayReveal />
      <LetterScreen />
      <FinalScreen replay={replay} />
    </main>
  );
}

function Experience({ media, replay, replayed }) {
  const root = useRef(null);
  const player = useRef(null);
  const entrance = useRef(null);
  const transition = useRef(null);
  const [started, setStarted] = useState(false);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    if (replayed) entrance.current?.focus({ preventScroll: true });
    return () => transition.current?.kill();
  }, [replayed]);

  function enter() {
    player.current?.enter();
    setEntering(true);
    if (!canAnimate()) {
      setStarted(true);
      return;
    }
    transition.current = gsap.to(root.current.querySelector('.intro'), {
      opacity: 0, duration: 0.36, ease: 'power2.in', onComplete: () => setStarted(true),
    });
  }

  return (
    <div className="experience" ref={root}>
      <BackgroundMusic playerRef={player} available={media.audio.includes(birthdayConfig.music.file)} />
      {started
        ? <Story photos={media.photos} replay={replay} player={player} />
        : <main><IntroScreen onEnter={enter} entering={entering} buttonRef={entrance} /></main>}
    </div>
  );
}

export default function App() {
  const media = useMediaInventory();
  const [session, setSession] = useState(0);

  function replay() {
    window.scrollTo(0, 0);
    setSession((number) => number + 1);
  }

  return <Experience key={session} media={media} replay={replay} replayed={session > 0} />;
}

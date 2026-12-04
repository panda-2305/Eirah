import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { mediaPath } from '../../utils/assets';

export default function BackgroundMusic({ playerRef, available }) {
  const audio = useRef(null);
  const engine = useRef({ desired: false, revision: 0, level: { value: 0 }, mood: 1 });
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const { file, loop, volume } = config.music;

  function fade(target, onComplete) {
    const state = engine.current;
    state.fade?.kill();
    state.fade = gsap.to(state.level, {
      value: target, duration: 0.55, ease: 'sine.inOut', onComplete,
      onUpdate: () => {
        if (state.gain) state.gain.gain.value = state.level.value;
        else if (audio.current) audio.current.volume = state.level.value;
      },
    });
  }

  function targetVolume() {
    return Math.max(0, Math.min(1, volume)) * engine.current.mood;
  }

  function play() {
    const element = audio.current;
    if (!element || failed || engine.current.desired) return;
    const state = engine.current;
    const revision = ++state.revision;
    state.fade?.kill();
    state.desired = true;
    const Context = window.AudioContext || window.webkitAudioContext;
    if (Context && !state.context) {
      try {
        state.context = new Context();
        state.gain = state.context.createGain();
        state.gain.gain.value = state.level.value;
        state.gain.connect(state.context.destination);
        state.context.createMediaElementSource(element).connect(state.gain);
      } catch {
        state.gain = null;
      }
    }
    state.context?.resume().catch(() => {});
    element.volume = state.gain ? 1 : state.level.value;
    setPlaying(true);
    Promise.resolve(element.play()).then(() => {
      if (revision === state.revision) fade(targetVolume());
    }).catch(() => {
      if (revision !== state.revision) return;
      state.desired = false;
      setPlaying(false);
      if (element.error) setFailed(true);
    });
  }

  function pause() {
    const state = engine.current;
    state.revision++;
    state.desired = false;
    setPlaying(false);
    fade(0, () => audio.current?.pause());
  }

  useImperativeHandle(playerRef, () => ({
    enter() { if (config.music.playOnEntrance) play(); },
    setWishMood(active) {
      const state = engine.current;
      state.mood = active ? 0.62 : 1;
      if (state.desired && audio.current && !audio.current.paused) fade(targetVolume());
    },
  }));

  useEffect(() => {
    const element = audio.current;
    const state = engine.current;
    return () => {
      state.revision++;
      state.desired = false;
      state.fade?.kill();
      element?.pause();
      if (state.context) {
        state.context.close().catch(() => {});
        state.context = null;
        state.gain = null;
      }
    };
  }, [available]);

  if (!available || !file) return null;
  return <>
    <audio ref={audio} src={mediaPath('audio', file)} loop={loop} preload="none" onEnded={() => {
      engine.current.desired = false;
      setPlaying(false);
    }} onError={() => {
      engine.current.desired = false;
      engine.current.revision++;
      engine.current.fade?.kill();
      setPlaying(false);
      setFailed(true);
    }} />
    {failed
      ? <span className="sr-only" role="status">Music is unavailable.</span>
      : <button type="button" className="icon-button music-toggle" aria-label={playing ? 'Pause background music' : 'Play background music'} onClick={playing ? pause : play}>
        {playing ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
      </button>}
  </>;
}

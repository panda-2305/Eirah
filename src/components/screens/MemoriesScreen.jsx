import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, PawPrint, X } from 'lucide-react';
import { gsap } from '../../animations/gsap';
import { birthdayConfig as config } from '../../config/birthdayConfig';
import { canAnimate, useMotion } from '../../hooks/useMotion';
import { mediaPath } from '../../utils/assets';
import { ChapterHeading, Scene } from '../common/Scene';
import Surprise from '../common/Surprise';
import Bloom from '../effects/Bloom';

function Photo({ photo, available, eager }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="photo-image">
      {available.includes(photo.file) && !broken
        ? <img src={mediaPath('photos', photo.file)} onError={() => setBroken(true)} loading={eager ? 'eager' : 'lazy'} decoding="async" width="720" height="900" alt={photo.alt} />
        : <div className="photo-placeholder" role="img" aria-label="Photo placeholder"><Bloom open /><span>♡</span></div>}
    </div>
  );
}

function PhotoViewer({ photos, index, setIndex, close, available }) {
  const dialog = useRef(null);
  const content = useRef(null);
  const touch = useRef(null);
  const active = photos[index];

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    document.body.classList.add('has-dialog');
    return () => {
      element.close();
      document.body.classList.remove('has-dialog');
    };
  }, []);
  useMotion(content, () => {
    gsap.from(content.current, { opacity: 0, y: 12, scale: 0.97, duration: 0.32, ease: 'power2.out' });
  }, [index]);

  const advance = (direction) => setIndex((current) => (current + direction + photos.length) % photos.length);

  return (
    <dialog ref={dialog} className="photo-dialog" aria-label="Full-screen photo viewer" onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          advance(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <button className="icon-button dialog-close" type="button" onClick={close} aria-label="Close photo viewer" autoFocus><X size={22} /></button>
      <div className="photo-viewer-body" onTouchStart={(event) => { touch.current = [event.touches[0].clientX, event.touches[0].clientY]; }} onTouchEnd={(event) => {
        if (!touch.current) return;
        const [x, y] = touch.current;
        const point = event.changedTouches[0];
        touch.current = null;
        const horizontal = point.clientX - x;
        if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > Math.abs(point.clientY - y) * 1.4) advance(horizontal < 0 ? 1 : -1);
      }}>
        <figure className="polaroid enlarged" ref={content} aria-live="polite">
          <Photo key={active.id} photo={active} available={available} eager />
          <figcaption>{active.caption}</figcaption>
        </figure>
        {active.note && <Surprise key={active.id} label="Open the hidden photo note" message={active.note} className="photo-secret"><Heart size={16} /></Surprise>}
      </div>
      {photos.length > 1 && <div className="dialog-nav">
        <button className="icon-button" type="button" onClick={() => advance(-1)} aria-label="Previous photo"><ArrowLeft size={19} /></button>
        <span>{index + 1} / {photos.length}</span>
        <button className="icon-button" type="button" onClick={() => advance(1)} aria-label="Next photo"><ArrowRight size={19} /></button>
      </div>}
    </dialog>
  );
}

export default function MemoriesScreen({ availablePhotos }) {
  const { photos } = config;
  const rail = useRef(null);
  const opener = useRef(null);
  const [index, setIndex] = useState(0);
  const [viewer, setViewer] = useState(null);

  function goTo(position) {
    const element = rail.current;
    const card = element.children[position];
    element.scrollTo({ left: card.offsetLeft - (element.clientWidth - card.offsetWidth) / 2, behavior: canAnimate() ? 'smooth' : 'auto' });
  }

  function onScroll() {
    const element = rail.current;
    const center = element.scrollLeft + element.clientWidth / 2;
    let closest = 0;
    let gap = Number.POSITIVE_INFINITY;
    for (const [position, card] of Array.from(element.children).entries()) {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (distance < gap) { gap = distance; closest = position; }
    }
    setIndex(closest);
  }

  useEffect(() => {
    if (viewer === null) opener.current?.focus({ preventScroll: true });
  }, [viewer]);

  return (
    <Scene id="memories" className="memories" art={<div className="fairy-lights" aria-hidden="true" />}>
      {(heading) => <>
        <ChapterHeading id={heading} title="A few pictures" accent="of you." />
        {photos.length > 0 && <>
          <div className="scrapbook" data-reveal>
            <div className="gallery-rail" ref={rail} onScroll={onScroll} aria-label="Swipeable scrapbook">
              {photos.map((photo, position) => (
                <div className="gallery-item" key={photo.id}>
                  <button className="polaroid" type="button" aria-label={`Enlarge photo: ${photo.caption}`} onClick={(event) => {
                    opener.current = event.currentTarget;
                    setViewer(position);
                  }}>
                    <Photo photo={photo} available={availablePhotos} />
                    <span className="photo-caption">{photo.caption}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          {photos.length > 1 && <div className="gallery-dots" aria-label="Choose a photo">
            {photos.map((photo, position) => <button key={photo.id} className="gallery-dot" type="button" aria-label={`Scroll to photo ${position + 1}`} aria-current={index === position ? 'true' : undefined} onClick={() => goTo(position)} />)}
          </div>}
        </>}
        <Surprise label="Tap the little pawprint" message={config.hidden.cat} className="cat-surprise"><PawPrint size={17} aria-hidden="true" /></Surprise>
        {viewer !== null && <PhotoViewer photos={photos} index={viewer} setIndex={setViewer} close={() => setViewer(null)} available={availablePhotos} />}
      </>}
    </Scene>
  );
}

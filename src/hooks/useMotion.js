import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '../animations/gsap';
import { birthdayConfig } from '../config/birthdayConfig';

export const canAnimate = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useMotion(scope, build, dependencies = []) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(scope);
    media.add('(prefers-reduced-motion: no-preference)', () => build());
    return () => media.revert();
  }, dependencies);
}

export function useReveal(scope) {
  useMotion(scope, () => {
    const groups = scope.current.querySelectorAll('[data-reveal]');
    for (const group of groups) {
      const children = [...group.children].filter((child) => child.hasAttribute('data-line'));
      gsap.from(children.length ? children : group, {
        opacity: 0, y: 16, duration: 0.7, stagger: 0.13, ease: 'power2.out',
        scrollTrigger: { trigger: group, start: 'top 92%', once: true },
      });
    }

    const backdrop = scope.current.querySelector('[data-parallax]');
    if (backdrop && birthdayConfig.animation.parallax) {
      gsap.fromTo(backdrop, { yPercent: -2.5 }, {
        yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
  });
}

export function ambient(trigger, animation) {
  const watcher = ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: ({ isActive }) => isActive ? animation.play() : animation.pause(),
  });
  if (watcher.isActive) animation.play();
}

export function useAmbient(scope, build, dependencies = []) {
  useMotion(scope, () => {
    if (!birthdayConfig.animation.ambient) return;
    const animation = build();
    if (animation) ambient(scope.current, animation);
  }, dependencies);
}

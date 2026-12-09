import { useGSAP } from '@gsap/react';
import { gsap, MOTION_EASE, prefersReducedMotion } from './motion';

export function playHeroEntrance(timeline, scope = null, startAt = 0) {
  const select = (selector) => (scope ? scope.querySelectorAll(selector) : selector);

  timeline
    .from(select('.hero__badge'), { autoAlpha: 0, y: 18, duration: 0.65 }, startAt)
    .from(select('.hero__role'), { autoAlpha: 0, y: 18, duration: 0.65 }, startAt + 0.14)
    .from(
      select('.hero__title-solid, .hero__title-outline'),
      { autoAlpha: 0, y: 34, duration: 0.85, stagger: 0.09 },
      startAt + 0.24,
    )
    .from(select('.hero__intro'), { autoAlpha: 0, y: 22, duration: 0.75 }, startAt + 0.42)
    .from(
      select('.hero__actions > *'),
      { autoAlpha: 0, y: 18, duration: 0.65, stagger: 0.08 },
      startAt + 0.54,
    )
    .from(
      select('[data-reveal-image]'),
      {
        autoAlpha: 0,
        y: 26,
        scale: 0.96,
        duration: 0.95,
        ease: MOTION_EASE.out,
      },
      startAt + 0.15,
    )
    .from(
      select('.hero__bar--top, .hero__bar--bottom'),
      {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.7,
        stagger: 0.12,
        ease: MOTION_EASE.out,
      },
      startAt + 0.4,
    );
}

export function useHeroReveal(scopeRef) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const section = scopeRef.current;
      if (!section) return;

      const entrance = gsap.timeline({
        defaults: {
          ease: MOTION_EASE.expo,
          clearProps: 'transform,opacity,visibility',
        },
      });

      playHeroEntrance(entrance, section, 0);
    },
    { scope: scopeRef },
  );
}

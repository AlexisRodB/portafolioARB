import gsap from 'gsap';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(Observer);

export const MOTION_EASE = {
  expo: 'expo.out',
  out: 'power3.out',
  inOut: 'power2.inOut',
  settle: 'power2.out',
  pop: 'back.out(1.6)',
};

export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

export { gsap, Observer };

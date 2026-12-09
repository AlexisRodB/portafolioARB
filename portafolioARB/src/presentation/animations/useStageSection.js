import { useLayoutEffect, useRef } from 'react';
import { gsap, MOTION_EASE } from './motion';
import { useStage } from './stageStore';

function getStackState(stepIndex, activeIndex, totalSteps) {
  const depth = stepIndex - activeIndex;
  if (depth < 0) {
    return {
      autoAlpha: 0,
      y: -38,
      scale: 0.94,
      filter: 'blur(3px)',
      zIndex: totalSteps + 2,
      pointerEvents: 'none',
    };
  }
  const isVisible = depth <= 2;
  return {
    autoAlpha: isVisible ? 1 - depth * 0.22 : 0,
    y: depth === 0 ? 0 : depth === 1 ? 22 : 42,
    scale: 1 - depth * 0.05,
    filter: `blur(${depth * 0.6}px)`,
    zIndex: isVisible ? totalSteps - depth : 0,
    pointerEvents: depth === 0 ? 'auto' : 'none',
  };
}

function getArcState(stepIndex, activeIndex) {
  const offset = stepIndex - activeIndex;
  if (offset === 0) {
    return {
      xPercent: 0,
      y: 0,
      scale: 1,
      autoAlpha: 1,
      filter: 'blur(0px)',
      zIndex: 3,
      pointerEvents: 'auto',
    };
  }
  const direction = offset > 0 ? 1 : -1;
  const isAdjacent = Math.abs(offset) === 1;
  return {
    xPercent: direction * (isAdjacent ? 64 : 108),
    y: isAdjacent ? 14 : 26,
    scale: isAdjacent ? 0.88 : 0.78,
    autoAlpha: isAdjacent ? 0.42 : 0,
    filter: isAdjacent ? 'blur(2.5px)' : 'blur(6px)',
    zIndex: isAdjacent ? 2 : 1,
    pointerEvents: 'none',
  };
}

/**
 * Conecta una sección con el escenario fijo maestro (`StageProvider`)
 * para reemplazar ítems internos y animar entradas entre secciones.
 */
export function useStageSection(sectionId, sectionRef, containerRef, options = {}) {
  const stage = useStage();
  const isStageEnabled = stage?.isStageEnabled ?? false;
  const registerSection = stage?.registerSection;
  const optionsRef = useRef(options);

  useLayoutEffect(() => {
    optionsRef.current = options;
  });

  useLayoutEffect(() => {
    if (!isStageEnabled || !registerSection) return undefined;

    const section = sectionRef.current;
    const container = containerRef?.current;
    if (!section) return undefined;

    section.classList.add('is-scroll-pinned');
    container?.classList.add('is-scroll-sequence');

    const steps = container ? gsap.utils.toArray('[data-scroll-step]', container) : [];
    const totalSteps = steps.length;
    let currentStep = 0;

    const handleSetStepImmediate = (stepIndex) => {
      currentStep = stepIndex;
      const { mode = 'replace', setStepImmediate } = optionsRef.current;
      if (setStepImmediate) {
        setStepImmediate(stepIndex, { section, container, steps, gsap });
        return;
      }
      if (totalSteps === 0) return;

      if (mode === 'stack') {
        steps.forEach((step, index) => {
          gsap.set(step, getStackState(index, stepIndex, totalSteps));
        });
      } else if (mode === 'carousel') {
        steps.forEach((step, index) => {
          gsap.set(step, getArcState(index, stepIndex));
        });
      } else {
        steps.forEach((step, index) => {
          const isCurrent = index === stepIndex;
          const dir = index < stepIndex ? -1 : 1;
          gsap.set(step, {
            autoAlpha: isCurrent ? 1 : 0,
            y: isCurrent ? 0 : dir * 36,
            scale: isCurrent ? 1 : index < stepIndex ? 0.94 : 1.03,
            filter: isCurrent ? 'blur(0px)' : 'blur(5px)',
            zIndex: isCurrent ? 2 : 1,
            pointerEvents: isCurrent ? 'auto' : 'none',
          });
        });
      }
    };

    const handleAnimateStep = (nextStepIndex, direction = 1) => {
      const { mode = 'replace', animateStep } = optionsRef.current;
      if (animateStep) {
        const result = animateStep(nextStepIndex, direction, {
          section,
          container,
          steps,
          gsap,
          ease: MOTION_EASE,
          currentStep,
        });
        currentStep = nextStepIndex;
        return result;
      }

      if (totalSteps === 0) return 0.5;
      const prevStepIndex = currentStep;
      currentStep = nextStepIndex;

      if (mode === 'stack') {
        steps.forEach((step, index) => {
          const target = getStackState(index, nextStepIndex, totalSteps);
          gsap.set(step, { zIndex: target.zIndex, pointerEvents: target.pointerEvents });
          gsap.to(step, {
            autoAlpha: target.autoAlpha,
            y: target.y,
            scale: target.scale,
            filter: target.filter,
            duration: 0.62,
            ease: MOTION_EASE.inOut,
          });
        });
        return 0.62;
      }

      if (mode === 'carousel') {
        const tl = gsap.timeline();
        steps.forEach((step, index) => {
          const target = getArcState(index, nextStepIndex);
          tl.set(step, { pointerEvents: target.pointerEvents }, 0)
            .set(step, { zIndex: target.zIndex }, 0.18)
            .to(
              step,
              {
                xPercent: target.xPercent,
                y: target.y,
                scale: target.scale,
                autoAlpha: target.autoAlpha,
                filter: target.filter,
                duration: 0.66,
                ease: MOTION_EASE.inOut,
              },
              0,
            );
        });
        return 0.66;
      }

      const outStep = steps[prevStepIndex];
      const inStep = steps[nextStepIndex];
      if (!outStep || !inStep || outStep === inStep) return 0.4;

      const moveDir = direction || Math.sign(nextStepIndex - prevStepIndex) || 1;
      const tl = gsap.timeline();

      tl.set(outStep, { pointerEvents: 'none', zIndex: 1 })
        .set(inStep, { pointerEvents: 'auto', zIndex: 2 })
        .to(
          outStep,
          {
            autoAlpha: 0,
            y: -moveDir * 34,
            scale: 0.94,
            filter: 'blur(5px)',
            duration: 0.48,
            ease: 'power2.in',
          },
          0,
        )
        .fromTo(
          inStep,
          {
            autoAlpha: 0,
            y: moveDir * 40,
            scale: 1.03,
            filter: 'blur(5px)',
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.62,
            ease: MOTION_EASE.expo,
          },
          0.12,
        );

      return 0.74;
    };

    const handleOnEnter = (tl, at, direction) => {
      const { onEnter } = optionsRef.current;
      if (onEnter) {
        onEnter(tl, at, direction, { section, container, gsap, ease: MOTION_EASE });
        return;
      }

      const headerItems = section.querySelectorAll(
        '.about__header > *, .stack__header > *, .why-me__header > *, .experience__header > *, .projects__header > *, .contact__header > *',
      );
      if (headerItems.length > 0) {
        tl.from(
          headerItems,
          {
            autoAlpha: 0,
            y: direction * 20,
            duration: 0.58,
            stagger: 0.055,
            ease: MOTION_EASE.out,
            clearProps: 'transform,opacity,visibility',
          },
          at,
        );
      }
    };

    const unregister = registerSection(sectionId, {
      element: section,
      onStepChange: (stepIndex) => optionsRef.current.onStepChange?.(stepIndex),
      setStepImmediate: handleSetStepImmediate,
      animateStep: handleAnimateStep,
      onEnter: handleOnEnter,
    });

    return () => {
      unregister();
      section.classList.remove('is-scroll-pinned');
      container?.classList.remove('is-scroll-sequence');
    };
  }, [isStageEnabled, registerSection, sectionId, sectionRef, containerRef]);

  return stage;
}

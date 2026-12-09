import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { gsap, MOTION_EASE, Observer, prefersReducedMotion } from './motion';
import { STAGE_SECTIONS, StageContext } from './stageStore';
import './stage.css';

function updateProgressIndicator(sectionEl, totalSteps, activeStep) {
  if (!sectionEl) return;
  const progressIndicator = sectionEl.querySelector('[data-scroll-progress]');
  if (!progressIndicator) return;

  const progressDots = Array.from(progressIndicator.querySelectorAll('[data-progress-step]'));
  const progressCount = progressIndicator.querySelector('[data-progress-count]');

  progressDots.forEach((dot, index) => {
    const fill = index <= activeStep ? 1 : 0;
    dot.style.setProperty('--dot-fill', String(fill));
    dot.classList.toggle('is-active', index === activeStep);
    dot.classList.toggle('is-complete', fill >= 1);
  });

  const remainingSteps = totalSteps - activeStep - 1;
  const remainingLabel =
    remainingSteps === 0
      ? 'completo'
      : `${remainingSteps === 1 ? 'falta' : 'faltan'} ${remainingSteps}`;

  progressIndicator.setAttribute('aria-valuenow', String(activeStep + 1));
  progressIndicator.setAttribute(
    'aria-valuetext',
    `Paso ${activeStep + 1} de ${totalSteps}; ${remainingLabel}`,
  );

  if (progressCount) {
    progressCount.textContent = `${String(activeStep + 1).padStart(2, '0')} / ${String(totalSteps).padStart(2, '0')} · ${remainingLabel}`;
  }
}

function getInitialSectionIndex() {
  if (typeof window === 'undefined') return 0;
  const hashId = window.location.hash.replace(/^#/, '');
  if (!hashId) return 0;
  const foundIndex = STAGE_SECTIONS.findIndex((item) => item.id === hashId);
  return foundIndex >= 0 ? foundIndex : 0;
}

export function StageProvider({ children }) {
  const isStageEnabled = !prefersReducedMotion();
  const initialIndex = isStageEnabled ? getInitialSectionIndex() : 0;

  const [location, setLocation] = useState({
    sectionIndex: initialIndex,
    stepIndex: 0,
  });

  const locationRef = useRef(location);
  const registryRef = useRef(new Map());
  const isAnimatingRef = useRef(false);
  const unlockTimerRef = useRef(null);

  const registerSection = useCallback((id, handlers) => {
    registryRef.current.set(id, handlers);
    return () => {
      registryRef.current.delete(id);
    };
  }, []);

  const syncSectionVisibility = useCallback((activeId) => {
    STAGE_SECTIONS.forEach(({ id }) => {
      const entry = registryRef.current.get(id);
      if (!entry?.element) return;
      const isActive = id === activeId;
      entry.element.setAttribute('aria-hidden', String(!isActive));
      entry.element.inert = !isActive;
    });
  }, []);

  const navigateTo = useCallback(
    (targetSectionIndex, targetStepIndex = 0, explicitDirection = null) => {
      if (!isStageEnabled) return;
      if (isAnimatingRef.current) return;

      const clampedSectionIndex = Math.min(
        Math.max(targetSectionIndex, 0),
        STAGE_SECTIONS.length - 1,
      );
      const targetMeta = STAGE_SECTIONS[clampedSectionIndex];
      const clampedStepIndex = Math.min(Math.max(targetStepIndex, 0), targetMeta.steps - 1);

      const current = locationRef.current;
      if (
        current.sectionIndex === clampedSectionIndex &&
        current.stepIndex === clampedStepIndex
      ) {
        return;
      }

      const currentMeta = STAGE_SECTIONS[current.sectionIndex];
      const currentEntry = registryRef.current.get(currentMeta.id);
      const targetEntry = registryRef.current.get(targetMeta.id);
      if (!currentEntry?.element || !targetEntry?.element) return;

      const direction =
        explicitDirection ??
        (clampedSectionIndex !== current.sectionIndex
          ? Math.sign(clampedSectionIndex - current.sectionIndex)
          : Math.sign(clampedStepIndex - current.stepIndex));

      isAnimatingRef.current = true;
      window.clearTimeout(unlockTimerRef.current);

      const releaseLock = (delay = 160) => {
        unlockTimerRef.current = window.setTimeout(() => {
          isAnimatingRef.current = false;
        }, delay);
      };

      const nextLoc = {
        sectionIndex: clampedSectionIndex,
        stepIndex: clampedStepIndex,
      };
      locationRef.current = nextLoc;
      setLocation(nextLoc);

      // Cambio de frame dentro de la misma sección
      if (currentMeta.id === targetMeta.id) {
        updateProgressIndicator(targetEntry.element, targetMeta.steps, clampedStepIndex);
        targetEntry.onStepChange?.(clampedStepIndex);
        const duration = targetEntry.animateStep?.(clampedStepIndex, direction) ?? 0.65;
        unlockTimerRef.current = window.setTimeout(() => {
          isAnimatingRef.current = false;
        }, Math.max(duration * 1000, 480) + 120);
        return;
      }

      // Cambio cinematográfico entre secciones en el mismo viewport fijo
      const outEl = currentEntry.element;
      const inEl = targetEntry.element;

      inEl.scrollTop = 0;
      targetEntry.setStepImmediate?.(clampedStepIndex);
      targetEntry.onStepChange?.(clampedStepIndex);
      updateProgressIndicator(inEl, targetMeta.steps, clampedStepIndex);
      syncSectionVisibility(targetMeta.id);

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(outEl, { clearProps: 'transform,filter' });
          gsap.set(inEl, { clearProps: 'transform,filter' });
          releaseLock(160);
        },
      });

      gsap.set(outEl, { zIndex: 1, pointerEvents: 'none' });
      gsap.set(inEl, {
        zIndex: 2,
        pointerEvents: 'auto',
        autoAlpha: 0,
        y: direction * 46,
        scale: 0.97,
        filter: 'blur(8px)',
      });

      tl.to(
        outEl,
        {
          autoAlpha: 0,
          y: -direction * 38,
          scale: 0.96,
          filter: 'blur(8px)',
          duration: 0.52,
          ease: MOTION_EASE.inOut,
        },
        0,
      ).to(
        inEl,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.72,
          ease: MOTION_EASE.expo,
        },
        0.12,
      );

      // Micro-animación de entrada de la sección entrante
      targetEntry.onEnter?.(tl, 0.16, direction);
    },
    [isStageEnabled, syncSectionVisibility],
  );

  const stepBy = useCallback(
    (direction) => {
      if (!isStageEnabled || direction === 0) return;
      const { sectionIndex, stepIndex } = locationRef.current;
      const currentMeta = STAGE_SECTIONS[sectionIndex];
      const candidateStep = stepIndex + direction;

      if (candidateStep >= 0 && candidateStep < currentMeta.steps) {
        navigateTo(sectionIndex, candidateStep, direction);
        return;
      }

      const nextSectionIndex = sectionIndex + direction;
      if (nextSectionIndex < 0 || nextSectionIndex >= STAGE_SECTIONS.length) return;

      const nextMeta = STAGE_SECTIONS[nextSectionIndex];
      const entryStep = direction > 0 ? 0 : nextMeta.steps - 1;
      navigateTo(nextSectionIndex, entryStep, direction);
    },
    [isStageEnabled, navigateTo],
  );

  const goToSection = useCallback(
    (sectionId, stepIndex = 0) => {
      const targetIndex = STAGE_SECTIONS.findIndex((item) => item.id === sectionId);
      if (targetIndex < 0) return;
      navigateTo(targetIndex, stepIndex);
    },
    [navigateTo],
  );

  const goToStep = useCallback(
    (sectionId, stepIndex) => {
      const targetIndex = STAGE_SECTIONS.findIndex((item) => item.id === sectionId);
      if (targetIndex < 0) return;
      const total = STAGE_SECTIONS[targetIndex].steps;
      const wrappedStep = ((stepIndex % total) + total) % total;
      navigateTo(targetIndex, wrappedStep);
    },
    [navigateTo],
  );

  // Configuración inicial de secciones en la escena fija
  useLayoutEffect(() => {
    if (!isStageEnabled) return undefined;

    document.documentElement.classList.add('is-stage-active');
    const activeMeta = STAGE_SECTIONS[locationRef.current.sectionIndex];

    STAGE_SECTIONS.forEach(({ id, steps }) => {
      const entry = registryRef.current.get(id);
      if (!entry?.element) return;

      const isActive = id === activeMeta.id;
      gsap.set(entry.element, {
        autoAlpha: isActive ? 1 : 0,
        zIndex: isActive ? 2 : 1,
        pointerEvents: isActive ? 'auto' : 'none',
        y: 0,
        scale: 1,
      });
      entry.setStepImmediate?.(0);
      updateProgressIndicator(entry.element, steps, 0);
    });

    syncSectionVisibility(activeMeta.id);

    return () => {
      document.documentElement.classList.remove('is-stage-active');
      window.clearTimeout(unlockTimerRef.current);
    };
  }, [isStageEnabled, syncSectionVisibility]);

  // Observer (wheel + touch) + teclado + enlaces internos (#ancla)
  useEffect(() => {
    if (!isStageEnabled) return undefined;

    const canAdvanceFromInnerScroll = (direction) => {
      const activeId = STAGE_SECTIONS[locationRef.current.sectionIndex]?.id;
      const activeEl = registryRef.current.get(activeId)?.element;
      if (!activeEl) return true;
      const hasOverflow = activeEl.scrollHeight > activeEl.clientHeight + 4;
      if (!hasOverflow) return true;
      if (direction > 0) {
        return activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 4;
      }
      return activeEl.scrollTop <= 4;
    };

    const observer = Observer.create({
      target: window,
      type: 'wheel,touch',
      wheelSpeed: -1,
      tolerance: 28,
      preventDefault: false,
      allowClicks: true,
      lockAxis: true,
      onStopDelay: 180,
      ignore: 'input, textarea, select, [contenteditable="true"]',
      onUp: () => {
        if (canAdvanceFromInnerScroll(1)) stepBy(1);
      },
      onDown: () => {
        if (canAdvanceFromInnerScroll(-1)) stepBy(-1);
      },
    });

    const handleKeyDown = (event) => {
      const target = event.target;
      const isEditable =
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"]');
      if (isEditable) return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        stepBy(1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        stepBy(-1);
      }
    };

    const handleAnchorClick = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hashId = link.getAttribute('href')?.slice(1);
      if (!hashId) return;
      const exists = STAGE_SECTIONS.some((item) => item.id === hashId);
      if (!exists) return;

      event.preventDefault();
      goToSection(hashId, 0);
      if (window.location.hash !== `#${hashId}`) {
        window.history.replaceState(null, '', `#${hashId}`);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      observer.kill();
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [goToSection, isStageEnabled, stepBy]);

  const activeSectionId = STAGE_SECTIONS[location.sectionIndex]?.id ?? 'inicio';

  const value = useMemo(
    () => ({
      isStageEnabled,
      activeSectionId,
      activeStepIndex: location.stepIndex,
      registerSection,
      goToSection,
      goToStep,
      stepBy,
    }),
    [
      isStageEnabled,
      activeSectionId,
      location.stepIndex,
      registerSection,
      goToSection,
      goToStep,
      stepBy,
    ],
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

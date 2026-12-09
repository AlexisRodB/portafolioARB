import './ScrollProgress.css';

function ScrollProgress({ label, steps, currentStep = 1 }) {
  const activeStep = Math.min(Math.max(currentStep, 1), steps);
  const activeIndex = activeStep - 1;
  const remainingSteps = steps - activeStep;
  const remainingLabel =
    remainingSteps === 0
      ? 'completo'
      : `${remainingSteps === 1 ? 'falta' : 'faltan'} ${remainingSteps}`;

  return (
    <div
      className="scroll-progress"
      role="progressbar"
      aria-label={`Progreso de ${label}`}
      aria-valuemin={1}
      aria-valuemax={steps}
      aria-valuenow={activeStep}
      aria-valuetext={`Paso ${activeStep} de ${steps}; ${remainingLabel}`}
      data-scroll-progress
    >
      <div className="scroll-progress__dots" aria-hidden="true">
        {Array.from({ length: steps }, (_, index) => (
          <span
            className={`scroll-progress__dot${index === activeIndex ? ' is-active' : ''}${
              index <= activeIndex ? ' is-complete' : ''
            }`}
            key={index}
            data-progress-step={index}
            style={{ '--dot-fill': index <= activeIndex ? 1 : 0 }}
          />
        ))}
      </div>
      <span className="scroll-progress__count" aria-live="polite" data-progress-count>
        {String(activeStep).padStart(2, '0')} / {String(steps).padStart(2, '0')} · {remainingLabel}
      </span>
    </div>
  );
}

export default ScrollProgress;

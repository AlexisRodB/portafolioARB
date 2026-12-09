import { useRef } from 'react';
import { experience } from '@/infrastructure/data/experience';
import ScrollCue from '@/presentation/components/ScrollCue';
import ScrollProgress from '@/presentation/components/ScrollProgress';
import { useStageSection } from '@/presentation/animations/useStageSection';
import './Experience.css';

function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  useStageSection('experiencia', sectionRef, timelineRef, {
    mode: 'replace',
  });

  return (
    <section id="experiencia" className="experience" ref={sectionRef}>
      <span className="experience__index" aria-hidden="true">
        {experience.index}
      </span>

      <div className="container">
        <header className="experience__header">
          <p className="experience__eyebrow">{experience.eyebrow}</p>
          <h2 className="experience__title">{experience.title}</h2>
          <p className="experience__subtitle">{experience.subtitle}</p>
        </header>

        <div className="experience__timeline" ref={timelineRef}>
          <article className="experience__item" data-scroll-step>
            <div className="experience__meta">
              <p className="experience__category">Formación</p>
              <p className="experience__period">Aprendizaje y especialización</p>
            </div>
            <span className="experience__marker" aria-hidden="true" />
            <div className="experience__content">
              <h3 className="experience__group-title">Mi punto de partida</h3>
              <div className="experience__education-list">
                {experience.education.map((education) => (
                  <section className="experience__card" key={education.institution}>
                    <div className="experience__card-heading">
                      <div>
                        <h4 className="experience__card-title">{education.institution}</h4>
                        <p className="experience__location">{education.location}</p>
                      </div>
                      <span className="experience__date">{education.period}</span>
                    </div>
                    <p className="experience__program">{education.program}</p>
                  </section>
                ))}
              </div>
            </div>
          </article>

          <article className="experience__item" data-scroll-step>
            <div className="experience__meta">
              <p className="experience__category">Experiencia laboral</p>
              <p className="experience__period">{experience.employment.period}</p>
            </div>
            <span className="experience__marker experience__marker--active" aria-hidden="true" />
            <div className="experience__content">
              <h3 className="experience__group-title">Mi siguiente capítulo</h3>
              <section className="experience__card">
                <div className="experience__card-heading">
                  <div>
                    <h4 className="experience__card-title">{experience.employment.company}</h4>
                    <p className="experience__location">{experience.employment.location}</p>
                  </div>
                  <span className="experience__date">{experience.employment.period}</span>
                </div>

                <p className="experience__role">{experience.employment.role}</p>
                <p className="experience__area">{experience.employment.area}</p>

                <ul className="experience__achievements">
                  {experience.employment.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>

                <div className="experience__impact" aria-label="Resultados">
                  {experience.employment.impact.map((result) => (
                    <div className="experience__impact-item" key={result.label}>
                      <strong>{result.value}</strong>
                      <span>{result.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </article>

        </div>
      </div>
      <ScrollProgress label="Formación y experiencia" steps={2} />
      <ScrollCue label="Desliza para ver formación y experiencia" />
    </section>
  );
}

export default Experience;

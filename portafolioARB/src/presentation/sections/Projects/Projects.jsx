import { useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { projects } from '@/infrastructure/data/projects';
import { useStageSection } from '@/presentation/animations/useStageSection';
import ScrollCue from '@/presentation/components/ScrollCue';
import ScrollProgress from '@/presentation/components/ScrollProgress';
import './Projects.css';

function Projects() {
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const projectCount = projects.items.length;

  const stage = useStageSection('proyectos', sectionRef, stackRef, {
    mode: 'carousel',
    onStepChange: setActiveIndex,
  });

  const moveProject = (direction) => {
    const nextIndex = (activeIndex + direction + projectCount) % projectCount;
    if (stage?.isStageEnabled) {
      stage.goToStep('proyectos', nextIndex);
      return;
    }
    setActiveIndex(nextIndex);
  };

  return (
    <section id="proyectos" className="projects" ref={sectionRef}>
      <span className="projects__index" aria-hidden="true">
        {projects.index}
      </span>

      <div className="container">
        <header className="projects__header">
          <p className="projects__eyebrow">Trabajo seleccionado</p>
          <h2 className="projects__title">{projects.title}</h2>
          <p className="projects__subtitle">{projects.subtitle}</p>
        </header>

        <ol
          className="projects__stack"
          ref={stackRef}
          aria-label="Carrusel de proyectos"
          aria-roledescription="carrusel"
        >
          {projects.items.map((project, index) => {
            const position =
              index === activeIndex
                ? 'active'
                : index === (activeIndex + 1) % projectCount
                  ? 'next'
                  : 'previous';

            return (
              <li
                className={`projects__stack-item projects__stack-item--${position}`}
                key={project.number}
                aria-current={position === 'active' ? 'true' : undefined}
                aria-hidden={position !== 'active'}
                inert={position !== 'active'}
                data-project-position={position}
                data-scroll-step
                style={{ '--stack-index': index }}
              >
                <article
                  className={`projects__card projects__card--${project.accent}`}
                  data-project-card
                  data-project-index={index}
                >
                  <div className="projects__preview">
                    <img
                      className="projects__preview-image"
                      src={project.preview.src}
                      alt={project.preview.alt}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="projects__number" aria-hidden="true">
                      {project.number}
                    </span>
                  </div>

                  <div className="projects__details">
                    <div className="projects__card-heading">
                      <h3 className="projects__card-title">{project.title}</h3>
                      <span className="projects__stack-label">{project.stack}</span>
                    </div>
                    <p className="projects__description">{project.description}</p>
                    <div
                      className="projects__links"
                      aria-label={`Repositorios de ${project.title}`}
                    >
                      {project.links.map((link) => (
                        <a
                          className="projects__link"
                          href={link.url}
                          key={link.label}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title}: abrir repositorio ${link.label} en GitHub`}
                        >
                          {link.label} <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div
          className="projects__carousel-controls"
          role="group"
          aria-label="Controles de proyectos"
        >
          <button
            className="projects__carousel-button"
            type="button"
            aria-label="Proyecto anterior"
            onClick={() => moveProject(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            className="projects__carousel-button"
            type="button"
            aria-label="Proyecto siguiente"
            onClick={() => moveProject(1)}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="projects__footer">
          <p>Explora cada proyecto y visita sus repositorios.</p>
          <a
            className="projects__github"
            href={projects.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver más en GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <ScrollProgress
        label="Trabajo seleccionado"
        steps={projectCount}
        currentStep={activeIndex + 1}
      />
      <ScrollCue label="Desliza para continuar" />
    </section>
  );
}

export default Projects;

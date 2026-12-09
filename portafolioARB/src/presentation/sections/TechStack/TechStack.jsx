import { useRef } from 'react';
import { getTechStack } from '@/config/container';
import ScrollCue from '@/presentation/components/ScrollCue';
import ScrollProgress from '@/presentation/components/ScrollProgress';
import { useStageSection } from '@/presentation/animations/useStageSection';
import { ICONS } from './icons';
import './TechStack.css';

const techStack = getTechStack();

const COPIES = 2;
const DURATIONS = [62, 66, 70];

function TechCard({ tech, groupTitle }) {
  const Icon = ICONS[tech.icon];
  return (
    <li className="stack__card" style={{ '--tech-color': tech.color }}>
      <span className="stack__icon">
        <Icon aria-hidden="true" />
      </span>
      <span className="stack__info">
        <span className="stack__name">{tech.name}</span>
        <span className="stack__group">{groupTitle}</span>
      </span>
    </li>
  );
}

function TechStack() {
  const sectionRef = useRef(null);
  const rowsRef = useRef(null);

  useStageSection('stack', sectionRef, rowsRef, {
    mode: 'replace',
  });

  return (
    <section id="stack" className="stack" ref={sectionRef}>
      <span className="stack__index" aria-hidden="true">
        {techStack.index}
      </span>

      <header className="container stack__header">
        <p className="stack__eyebrow">
          {techStack.eyebrow}
        </p>
        <h2 className="stack__title">
          {techStack.titleSolid} <span>{techStack.titleAccent}</span>
        </h2>
        <p className="stack__subtitle">
          {techStack.subtitle}
        </p>
      </header>

      <div className="stack__rows" ref={rowsRef}>
        {techStack.groups.map((group, index) => (
          <div className="stack__row" key={group.id} data-scroll-step>
            <div className="container">
              <h3 className="stack__row-title">
                {group.title} <span>{String(group.items.length).padStart(2, '0')}</span>
              </h3>
            </div>

            <div className="container">
              <div className="stack__marquee">
                <div
                  className={`stack__track ${index % 2 === 1 ? 'stack__track--reverse' : ''}`}
                  style={{ '--duration': `${DURATIONS[index] ?? 88}s` }}
                >
                  {Array.from({ length: COPIES }, (_, copy) => (
                    <ul
                      key={copy}
                      className="stack__list"
                      aria-hidden={copy > 0 ? 'true' : undefined}
                      aria-label={copy === 0 ? `Tecnologías de ${group.title}` : undefined}
                    >
                      {group.items.map((tech) => (
                        <TechCard key={tech.name} tech={tech} groupTitle={group.title} />
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ScrollProgress label="Herramientas" steps={techStack.groups.length} />
      <ScrollCue label="Desliza para ver herramientas" />
    </section>
  );
}

export default TechStack;

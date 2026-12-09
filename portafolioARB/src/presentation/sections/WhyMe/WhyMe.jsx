import { useRef } from 'react';
import {
  FiBookOpen,
  FiCheckCircle,
  FiLayers,
  FiMessageCircle,
  FiTarget,
} from 'react-icons/fi';
import ScrollCue from '@/presentation/components/ScrollCue';
import ScrollProgress from '@/presentation/components/ScrollProgress';
import { useStageSection } from '@/presentation/animations/useStageSection';
import './WhyMe.css';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Entender antes de construir',
    description:
      'Primero comprendo el problema, el contexto y lo que realmente necesita la solución.',
    Icon: FiTarget,
  },
  {
    number: '02',
    title: 'Aprender siempre',
    description:
      'Mantengo la curiosidad, recibo el feedback y convierto cada reto en una oportunidad para crecer.',
    Icon: FiBookOpen,
  },
  {
    number: '03',
    title: 'Construir con criterio',
    description:
      'Busco soluciones claras y mantenibles, cuidando tanto los detalles como el propósito.',
    Icon: FiLayers,
  },
  {
    number: '04',
    title: 'Comunicar con claridad',
    description:
      'Comparto avances, escucho perspectivas y colaboro para que las ideas lleguen a buen puerto.',
    Icon: FiMessageCircle,
  },
  {
    number: '05',
    title: 'Enfocarme en el impacto',
    description:
      'Mido el éxito por el valor que una solución aporta a las personas, no solo por el código.',
    Icon: FiCheckCircle,
  },
];

function WhyMe() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useStageSection('por-que-elegirme', sectionRef, cardsRef, {
    mode: 'stack',
  });

  return (
    <section id="por-que-elegirme" className="why-me" ref={sectionRef}>
      <span className="why-me__index" aria-hidden="true">
        03 / ENFOQUE
      </span>

      <div className="container">
        <header className="why-me__header">
          <p className="why-me__eyebrow">Mi enfoque</p>
          <h2 className="why-me__title">
            Más que escribir <span>código.</span>
          </h2>
          <p className="why-me__subtitle">
            Desarrollo soluciones con intención, calidad y una mentalidad que siempre busca
            mejorar.
          </p>
        </header>

        <ol className="why-me__grid" ref={cardsRef} data-scroll-stack>
          {PRINCIPLES.map(({ number, title, description, Icon }) => (
            <li className="why-me__card" key={number} data-scroll-step>
              <span className="why-me__card-number">{number}</span>
              <span className="why-me__card-icon" aria-hidden="true">
                <Icon />
              </span>
              <h3 className="why-me__card-title">{title}</h3>
              <p className="why-me__card-description">{description}</p>
            </li>
          ))}
        </ol>

        <p className="why-me__summary">
          El éxito de un proyecto no está solo en el <strong>código</strong>, sino en el{' '}
          <strong>impacto</strong> que genera.
        </p>
      </div>
      <ScrollProgress label="Mi enfoque" steps={PRINCIPLES.length} />
      <ScrollCue label="Desliza para descubrir mi enfoque" />
    </section>
  );
}

export default WhyMe;

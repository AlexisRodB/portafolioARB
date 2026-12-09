import { useRef } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';
import { getProfile } from '@/config/container';
import ScrollCue from '@/presentation/components/ScrollCue';
import { useStageSection } from '@/presentation/animations/useStageSection';
import './About.css';

const { about } = getProfile();
const ICONS = { linkedin: FaLinkedinIn, github: FaGithub };

function About() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useStageSection('sobre-mi', sectionRef, stageRef, {
    mode: 'custom',
    setStepImmediate: (stepIndex, { section, gsap }) => {
      const showAll = stepIndex >= 1;
      gsap.set(section.querySelector('.about__frame'), {
        scale: showAll ? 1.03 : 1,
        y: showAll ? -8 : 0,
      });
      gsap.set(section.querySelector('.about__greeting'), {
        autoAlpha: showAll ? 0.78 : 1,
        y: showAll ? -4 : 0,
      });
      gsap.set(section.querySelectorAll('.about__text, .about__cv, .about__social'), {
        autoAlpha: showAll ? 1 : 0,
        y: showAll ? 0 : 22,
        filter: showAll ? 'blur(0px)' : 'blur(4px)',
        pointerEvents: showAll ? 'auto' : 'none',
      });
    },
    animateStep: (stepIndex, _dir, { section, gsap, ease }) => {
      const showAll = stepIndex >= 1;
      const tl = gsap.timeline();

      tl.to(
        section.querySelector('.about__frame'),
        { scale: showAll ? 1.03 : 1, y: showAll ? -8 : 0, duration: 0.65, ease: ease.inOut },
        0,
      )
        .to(
          section.querySelector('.about__greeting'),
          { autoAlpha: showAll ? 0.78 : 1, y: showAll ? -4 : 0, duration: 0.5, ease: ease.out },
          0,
        )
        .to(
          section.querySelectorAll('.about__text, .about__cv, .about__social'),
          {
            autoAlpha: showAll ? 1 : 0,
            y: showAll ? 0 : 22,
            filter: showAll ? 'blur(0px)' : 'blur(4px)',
            pointerEvents: showAll ? 'auto' : 'none',
            duration: 0.62,
            stagger: showAll ? 0.08 : 0.04,
            ease: showAll ? ease.expo : 'power2.in',
          },
          0.04,
        );

      return 0.72;
    },
    onEnter: (tl, at, direction, { section, ease }) => {
      tl.from(
        section.querySelectorAll('.about__frame, .about__eyebrow, .about__title'),
        {
          autoAlpha: 0,
          y: direction * 22,
          duration: 0.65,
          stagger: 0.06,
          ease: ease.expo,
          clearProps: 'transform,opacity,visibility',
        },
        at,
      );
    },
  });

  return (
    <section id="sobre-mi" className="about" ref={sectionRef}>
      <span className="about__index" aria-hidden="true">
        {about.index}
      </span>

      <div className="container about__inner" ref={stageRef}>
        <div className="about__visual">
          <div className="about__frame">
            <img src={about.image.src} alt={about.image.alt} width="400" height="460" />
          </div>

          <div className="about__socials">
            {about.socials.map((social) => {
              const Icon = ICONS[social.icon];
              const content = (
                <>
                  <Icon aria-hidden="true" /> {social.label}
                </>
              );
              return social.url ? (
                <a
                  key={social.label}
                  href={social.url}
                  className="about__social"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <span key={social.label} className="about__social about__social--off">
                  {content}
                </span>
              );
            })}
          </div>
        </div>

        <div className="about__content">
          <p className="about__eyebrow">
            {about.eyebrow}
          </p>

          <h2 className="about__title">
            {about.titleSolid} <span>{about.titleAccent}</span>
          </h2>

          <p className="about__greeting">
            {about.greeting.before}
            <strong>{about.greeting.name}</strong>
            {about.greeting.after}
          </p>

          <p className="about__text">
            {about.description}
          </p>

          <div>
            <a href={about.cv.file} download={about.cv.filename} className="about__cv">
              <FiDownload aria-hidden="true" /> {about.cv.label}
            </a>
          </div>
        </div>
      </div>
      <ScrollCue label="Desliza para continuar" />
    </section>
  );
}

export default About;

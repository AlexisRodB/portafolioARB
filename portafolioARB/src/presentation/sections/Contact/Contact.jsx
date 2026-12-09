import { useRef } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowUpRight, FiSend } from 'react-icons/fi';
import { getProfile } from '@/config/container';
import { useStageSection } from '@/presentation/animations/useStageSection';
import { createGmailComposeUrl } from './createGmailComposeUrl';
import './Contact.css';

const { contact, about } = getProfile();

const SOCIAL_ICONS = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
};

function Contact() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useStageSection('contacto', sectionRef, stageRef, {
    mode: 'custom',
    setStepImmediate: (stepIndex, { section, gsap }) => {
      const form = section.querySelector('.contact__form');
      const aside = section.querySelector('.contact__aside');
      const socialItems = section.querySelectorAll('.contact__social-link, .contact__email');
      if (!form || !aside) return;

      const isMobile = window.matchMedia?.('(max-width: 767.98px)')?.matches ?? false;
      const showAside = stepIndex >= 1;

      if (isMobile) {
        gsap.set(form, {
          autoAlpha: showAside ? 0 : 1,
          y: showAside ? -28 : 0,
          scale: showAside ? 0.95 : 1,
          filter: showAside ? 'blur(4px)' : 'blur(0px)',
          pointerEvents: showAside ? 'none' : 'auto',
        });
        gsap.set(aside, {
          autoAlpha: showAside ? 1 : 0,
          y: showAside ? 0 : 32,
          scale: showAside ? 1 : 0.96,
          filter: showAside ? 'blur(0px)' : 'blur(4px)',
          pointerEvents: showAside ? 'auto' : 'none',
        });
        gsap.set(socialItems, { autoAlpha: 1, y: 0 });
      } else {
        gsap.set(form, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          pointerEvents: 'auto',
        });
        gsap.set(aside, {
          autoAlpha: showAside ? 1 : 0.28,
          y: showAside ? 0 : 26,
          scale: showAside ? 1 : 0.96,
          filter: showAside ? 'blur(0px)' : 'blur(4px)',
          pointerEvents: showAside ? 'auto' : 'none',
        });
        gsap.set(socialItems, {
          autoAlpha: showAside ? 1 : 0,
          y: showAside ? 0 : 12,
        });
      }
    },
    animateStep: (stepIndex, _dir, { section, gsap, ease }) => {
      const form = section.querySelector('.contact__form');
      const aside = section.querySelector('.contact__aside');
      const socialItems = section.querySelectorAll('.contact__social-link, .contact__email');
      if (!form || !aside) return 0.5;

      const isMobile = window.matchMedia?.('(max-width: 767.98px)')?.matches ?? false;
      const showAside = stepIndex >= 1;
      const tl = gsap.timeline();

      if (isMobile) {
        tl.to(
          form,
          {
            autoAlpha: showAside ? 0 : 1,
            y: showAside ? -28 : 0,
            scale: showAside ? 0.95 : 1,
            filter: showAside ? 'blur(4px)' : 'blur(0px)',
            pointerEvents: showAside ? 'none' : 'auto',
            duration: 0.48,
            ease: showAside ? 'power2.in' : ease.expo,
          },
          showAside ? 0 : 0.12,
        ).to(
          aside,
          {
            autoAlpha: showAside ? 1 : 0,
            y: showAside ? 0 : 32,
            scale: showAside ? 1 : 0.96,
            filter: showAside ? 'blur(0px)' : 'blur(4px)',
            pointerEvents: showAside ? 'auto' : 'none',
            duration: 0.6,
            ease: showAside ? ease.expo : 'power2.in',
          },
          showAside ? 0.12 : 0,
        );
      } else {
        tl.to(
          aside,
          {
            autoAlpha: showAside ? 1 : 0.28,
            y: showAside ? 0 : 26,
            scale: showAside ? 1 : 0.96,
            filter: showAside ? 'blur(0px)' : 'blur(4px)',
            pointerEvents: showAside ? 'auto' : 'none',
            duration: 0.62,
            ease: ease.expo,
          },
          0,
        ).to(
          socialItems,
          {
            autoAlpha: showAside ? 1 : 0,
            y: showAside ? 0 : 12,
            duration: 0.45,
            stagger: 0.07,
            ease: ease.out,
          },
          0.12,
        );
      }

      return 0.65;
    },
  });

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const gmailComposeUrl = createGmailComposeUrl({
      name: String(formData.get('name')),
      email: String(formData.get('email')),
      message: String(formData.get('message')),
    });

    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contacto" className="contact" ref={sectionRef}>
      <span className="contact__index" aria-hidden="true">
        {contact.index}
      </span>

      <div className="container contact__stage" ref={stageRef}>
        <header className="contact__header">
          <p className="contact__eyebrow">{contact.eyebrow}</p>
          <h2 className="contact__title">{contact.title}</h2>
          <p className="contact__description">{contact.description}</p>
        </header>

        <div className="contact__layout">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="contact-name">Tu nombre</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                placeholder="¿Cómo te llamas?"
                required
                minLength={2}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Tu correo</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                placeholder="tu@correo.com"
                required
                type="email"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">¿En qué puedo ayudarte?</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Cuéntame brevemente sobre tu idea..."
                required
                minLength={10}
                rows={5}
              />
            </div>

            <button className="contact__submit" type="submit">
              Preparar mensaje <FiSend aria-hidden="true" />
            </button>
            <p className="contact__form-note">{contact.formNote}</p>
          </form>

          <aside className="contact__aside">
            <h3>{contact.socialsTitle}</h3>
            <p>Conectemos y sigamos la conversación por aquí.</p>

            <div className="contact__socials">
              {about.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                if (!Icon) return null;

                return (
                  <a
                    className="contact__social-link"
                    href={social.url}
                    key={social.icon}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="contact__social-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>{social.label}</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <a
              className="contact__email"
              href={createGmailComposeUrl()}
              rel="noopener noreferrer"
              target="_blank"
            >
              {contact.email}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;

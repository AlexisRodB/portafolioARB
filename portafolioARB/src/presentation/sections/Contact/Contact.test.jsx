import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Contact from './Contact.jsx';
import { createGmailComposeUrl } from './createGmailComposeUrl';

describe('Contact', () => {
  it('muestra el formulario y los enlaces sociales', () => {
    render(<Contact />);

    expect(screen.getByRole('heading', { level: 2, name: /¿tienes una idea en mente/i }))
      .toBeInTheDocument();
    expect(screen.getByLabelText(/tu nombre/i)).toBeRequired();
    expect(screen.getByLabelText(/tu correo/i)).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText(/¿en qué puedo ayudarte/i)).toBeRequired();
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/alexis-rodriguez-375436362',
    );
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/AlexisRodB',
    );
    expect(screen.getByRole('link', { name: /alecraftyt291@gmail\.com/i })).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=alecraftyt291%40gmail.com',
    );
  });

  it('prepara un borrador de Gmail con los datos del visitante', () => {
    const gmailComposeUrl = createGmailComposeUrl({
      name: 'Alexis',
      email: 'alexis@example.com',
      message: 'Hablemos de un proyecto nuevo.',
    });
    const query = new URL(gmailComposeUrl).searchParams;

    expect(gmailComposeUrl).toMatch(/^https:\/\/mail\.google\.com\/mail\/\?/);
    expect(query.get('view')).toBe('cm');
    expect(query.get('to')).toBe('alecraftyt291@gmail.com');
    expect(query.get('su')).toBe('Mensaje desde mi portafolio: Alexis');
    expect(query.get('body')).toBe(
      'Nombre: Alexis\nCorreo: alexis@example.com\n\nHablemos de un proyecto nuevo.',
    );
  });
});

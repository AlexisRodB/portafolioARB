import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from './Projects.jsx';

describe('Projects', () => {
  it('muestra tres tarjetas y un enlace al perfil de GitHub', () => {
    const { container } = render(<Projects />);

    expect(
      screen.getByRole('heading', { level: 2, name: /del concepto al resultado/i }),
    ).toBeInTheDocument();
    expect(container.querySelectorAll('[data-project-card]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-project-position="active"]')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 3, name: 'HouskyTask' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /panel de houskytask/i })).toHaveAttribute(
      'src',
      '/assets/projects/houskytask.png',
    );
    expect(
      screen.getByRole('link', { name: /houskytask: abrir repositorio frontend/i }),
    ).toHaveAttribute('href', 'https://github.com/AlexisRodB/HouskyTask.git');
    expect(
      screen.getByRole('link', { name: /houskytask: abrir repositorio backend/i }),
    ).toHaveAttribute('href', 'https://github.com/AlexisRodB/houskytask-api.git');

    const githubLink = screen.getByRole('link', { name: /ver más en github/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/AlexisRodB');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('cambia el proyecto activo solo al usar los controles del carrusel', async () => {
    const user = userEvent.setup();
    const { container } = render(<Projects />);
    const activeProject = () =>
      container.querySelector('[data-project-position="active"] [data-project-card]');

    expect(activeProject()).toHaveAttribute('data-project-index', '0');

    await user.click(screen.getByRole('button', { name: 'Proyecto siguiente' }));
    expect(activeProject()).toHaveAttribute('data-project-index', '1');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
    expect(
      screen.getByRole('heading', { level: 3, name: 'E-commerce Chevignon' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /e-commerce chevignon: abrir repositorio frontend/i }),
    ).toHaveAttribute('href', 'https://github.com/AlexisRodB/react-chevignon.git');

    await user.click(screen.getByRole('button', { name: 'Proyecto anterior' }));
    expect(activeProject()).toHaveAttribute('data-project-index', '0');

    await user.click(screen.getByRole('button', { name: 'Proyecto anterior' }));
    expect(activeProject()).toHaveAttribute('data-project-index', '2');
    expect(screen.getByRole('heading', { level: 3, name: 'Pasión Viajera' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /pasión viajera: abrir repositorio backend/i }),
    ).toHaveAttribute('href', 'https://github.com/Jonathan-DLC/pasion-viajera-backend.git');
    expect(
      screen.getByRole('link', { name: /pasión viajera: abrir repositorio frontend/i }),
    ).toHaveAttribute(
      'href',
      'https://github.com/SebastianGarcia333/Proyecto_Gestion_de_reservas.git',
    );
  });
});

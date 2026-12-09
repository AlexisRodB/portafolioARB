import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Experience from './Experience.jsx';

describe('Experience', () => {
  it('presenta formación y experiencia laboral', () => {
    render(<Experience />);

    expect(screen.getByRole('heading', { level: 2, name: /cada paso cuenta/i }))
      .toBeInTheDocument();
    expect(screen.getByText('CESDE')).toBeInTheDocument();
    expect(screen.getByText('Generation')).toBeInTheDocument();
    expect(screen.getByText('Grupo Uribe (GCO)')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
    expect(screen.getByText('20%')).toBeInTheDocument();
    expect(screen.queryByText(/proyecto personal/i)).not.toBeInTheDocument();
  });

  it('muestra las contribuciones de la experiencia laboral', () => {
    render(<Experience />);

    expect(screen.getByText(/arquitectura hexagonal/i)).toBeInTheDocument();
    expect(screen.getByText(/redención de giftcards/i)).toBeInTheDocument();
  });
});

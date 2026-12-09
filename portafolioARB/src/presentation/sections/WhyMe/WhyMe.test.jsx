import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import WhyMe from './WhyMe.jsx';

describe('WhyMe', () => {
  it('muestra la sección de enfoque con cinco principios', () => {
    render(<WhyMe />);

    expect(
      screen.getByRole('heading', { level: 2, name: /más que escribir código/i }),
    ).toBeInTheDocument();

    const cards = screen.getAllByRole('listitem');
    expect(cards).toHaveLength(5);
    expect(within(cards[0]).getByRole('heading', { name: /entender antes de construir/i }))
      .toBeInTheDocument();
    expect(within(cards[4]).getByRole('heading', { name: /enfocarme en el impacto/i }))
      .toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('rend la page Home par défaut', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Remédiation Différenciée IA/i }),
    ).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it("rend la page d'accueil avec le hero", () => {
    render(<App />);
    // Le H1 du hero contient la tagline principale.
    expect(
      screen.getByRole('heading', { level: 1, name: /Remonte le fil de tes lacunes/i }),
    ).toBeInTheDocument();
  });

  it('affiche la navigation principale', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /Accueil/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Élève/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Prof/i })).toBeInTheDocument();
  });
});

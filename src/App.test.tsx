import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('rend sans crasher', () => {
    render(<App />);
    expect(screen.getByText(/App/i)).toBeInTheDocument();
  });
});

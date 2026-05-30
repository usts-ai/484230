import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SnapAI homepage', () => {
  render(<App />);
  expect(screen.getByText(/SnapAI/i)).toBeInTheDocument();
  expect(screen.getByText(/legende/i)).toBeInTheDocument();
});

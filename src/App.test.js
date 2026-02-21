import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Dev Consultants heading', () => {
  render(<App />);
  const heading = screen.getByText(/Dev Consultants/i);
  expect(heading).toBeInTheDocument();
});

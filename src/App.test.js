import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the Dev Consultants brand', () => {
  render(<App />);
  expect(screen.getAllByText(/Dev Consultants/i).length).toBeGreaterThan(0);
});

test('offers a beginner-friendly start-here section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /New to websites\?/i })).toBeInTheDocument();
  expect(screen.getAllByText(/No jargon/i).length).toBeGreaterThan(0);
});

test('shows the beginner FAQ and plain-English glossary', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Questions beginners/i })).toBeInTheDocument();
  expect(screen.getByText(/Plain-English glossary/i)).toBeInTheDocument();
  expect(screen.getByText('Domain')).toBeInTheDocument();
});

test('contact form asks what the visitor needs help with', () => {
  render(<App />);
  expect(screen.getByLabelText(/Your name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/What do you need help with\?/i)).toBeInTheDocument();
});

test('FAQ answers expand when clicked', () => {
  render(<App />);
  const firstQuestion = screen.getByText(/I don’t know exactly what I want yet/i);
  const details = firstQuestion.closest('details');
  expect(details).not.toHaveAttribute('open');
  fireEvent.click(firstQuestion);
  expect(details).toHaveAttribute('open');
});


import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DriveLux navbar brand', () => {
  render(<App />);
  const brandElement = screen.getByRole('navigation').querySelector('.brand-name');
  expect(brandElement).toBeInTheDocument();
  expect(brandElement.textContent).toBe('DriveLux');
});

test('renders hero headline', () => {
  render(<App />);
  const headline = screen.getByRole('heading', { level: 1 });
  expect(headline).toBeInTheDocument();
  expect(headline.textContent).toContain('Dream Car');
});

test('renders World Clock toggle button', () => {
  render(<App />);
  const clockBtn = screen.getByRole('button', { name: /World Clock/i });
  expect(clockBtn).toBeInTheDocument();
});

test('renders Featured Vehicles section', () => {
  render(<App />);
  const section = screen.getByText(/Featured Vehicles/i);
  expect(section).toBeInTheDocument();
});

test('renders contact form', () => {
  render(<App />);
  const submitBtn = screen.getByRole('button', { name: /Get In Touch/i });
  expect(submitBtn).toBeInTheDocument();
});

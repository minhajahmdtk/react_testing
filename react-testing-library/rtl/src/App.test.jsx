import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../src/App';
import '@testing-library/jest-dom/vitest';



describe('App component', () => {
  it('renders headline successfully', () => {
    render(<App />);

    expect(screen.getByText(/Hello World/i)).toBeInTheDocument();
  });

  it('renders h1 heading', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 2 });

    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Welcome');
  });
});


import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';

import Calculator from '../src/components/Calculator';

describe('Simple Calculator', () => {
  it('contains two inputs', () => {
    render(<Calculator />);

    const inputs = screen.getAllByRole('spinbutton');

    expect(inputs).toHaveLength(2);
  });

  it('contains a Sum button', () => {
    render(<Calculator />);

    const button = screen.getByRole('button', {
      name: 'Sum',
    });

    expect(button).toBeInTheDocument();
  });

  it('displays initial value as Sum = 0', () => {
    render(<Calculator />);

    expect(screen.getByText('Sum = 0')).toBeInTheDocument();
  });

  it('generates the intended result', async () => {
    const user = userEvent.setup();

    render(<Calculator />);

    const inputs = screen.getAllByRole('spinbutton');

    await user.type(inputs[0], '10');
    await user.type(inputs[1], '20');

    await user.click(
      screen.getByRole('button', {
        name: 'Sum',
      })
    );

    expect(screen.getByText('Sum = 30')).toBeInTheDocument();
  });

  it('updates the sum value', async () => {
    const user = userEvent.setup();

    render(<Calculator />);

    const inputs = screen.getAllByRole('spinbutton');

    await user.type(inputs[0], '5');
    await user.type(inputs[1], '7');

    await user.click(
      screen.getByRole('button', {
        name: 'Sum',
      })
    );

    expect(screen.getByText('Sum = 12')).toBeInTheDocument();
  });
});
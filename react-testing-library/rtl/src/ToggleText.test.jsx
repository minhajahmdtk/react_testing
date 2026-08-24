import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import ToggleText from '../src/components/ToggleText';

describe('ToggleText Component', () => {
  it('contains the text', () => {
    render(<ToggleText />);

    expect(
      screen.getByText('Hello, this is my text')
    ).toBeInTheDocument();
  });

  it('contains a Hide button', () => {
    render(<ToggleText />);

    const button = screen.getByRole('button', {
      name: 'Hide',
    });

    expect(button).toBeInTheDocument();
  });

  it('hides the text when Hide button is clicked', async () => {
    const user = userEvent.setup();

    render(<ToggleText />);

    const button = screen.getByRole('button', {
      name: 'Hide',
    });

    await user.click(button);

    expect(
      screen.queryByText('Hello, this is my text')
    ).not.toBeInTheDocument();
  });

  it('shows the text again when Show button is clicked', async () => {
    const user = userEvent.setup();

    render(<ToggleText />);

    const hideButton = screen.getByRole('button', {
      name: 'Hide',
    });

    await user.click(hideButton);

    expect(
      screen.queryByText('Hello, this is my text')
    ).not.toBeInTheDocument();

    const showButton = screen.getByRole('button', {
      name: 'Show',
    });

    await user.click(showButton);

    expect(
      screen.getByText('Hello, this is my text')
    ).toBeInTheDocument();
  });
});
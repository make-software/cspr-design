import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from 'styled-components';
import { themeConfig } from '../src/lib/theme-config';
import Copy from '../src/lib/components/copy/copy';

const copyToClipboard = vi.hoisted(() => vi.fn());
vi.mock('copy-to-clipboard', () => ({ default: copyToClipboard }));

afterEach(() => {
  cleanup();
  copyToClipboard.mockClear();
});

const renderCopy = (minified = false) =>
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Copy value="hash" label="Copy hash" minified={minified} />
    </ThemeProvider>,
  );

it('exposes a named button even when minified', () => {
  renderCopy(true);
  expect(screen.getByRole('button', { name: 'Copy hash' })).toHaveAttribute(
    'tabindex',
    '0',
  );
});

it('names a minified button without label generically', () => {
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Copy value="hash" minified />
    </ThemeProvider>,
  );
  expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument();
});

it('keeps the default label when not minified', () => {
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Copy value="hash" />
    </ThemeProvider>,
  );
  expect(
    screen.getByRole('button', { name: 'Copy Public Key' }),
  ).toBeInTheDocument();
});

it.each(['Enter', ' '])('copies on %j key', (key) => {
  renderCopy();
  fireEvent.keyDown(screen.getByRole('button', { name: 'Copy hash' }), { key });
  expect(copyToClipboard).toHaveBeenCalledWith('hash');
});

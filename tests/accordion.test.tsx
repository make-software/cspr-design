import React from 'react';
import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from 'styled-components';
import { themeConfig } from '../src/lib/theme-config';
import Accordion from '../src/lib/components/accordion/accordion';

afterEach(cleanup);

const renderAccordion = (
  props: { isOpen?: boolean; backgroundColor?: string } = {},
) =>
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Accordion
        data-testid="container"
        renderContent={() => <div>Content</div>}
        {...props}
      >
        {({ isOpen }) => <span>{isOpen ? 'Opened' : 'Closed'}</span>}
      </Accordion>
    </ThemeProvider>,
  );

it('exposes the toggle as a button with aria-expanded', () => {
  renderAccordion();
  const toggle = screen.getByRole('button', { name: 'Closed' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByText('Content')).toBeNull();

  fireEvent.click(toggle);

  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(toggle).toHaveTextContent('Opened');
  expect(screen.getByText('Content')).toBeInTheDocument();
});

it('toggles with Enter and Space', () => {
  renderAccordion();
  const toggle = screen.getByRole('button');

  fireEvent.keyDown(toggle, { key: 'Enter' });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');

  fireEvent.keyDown(toggle, { key: ' ' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

it('ignores keys from focusable elements inside the header', () => {
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Accordion renderContent={() => null}>
        {() => <button>Inner</button>}
      </Accordion>
    </ThemeProvider>,
  );
  const inner = screen.getByText('Inner');

  const notPrevented = fireEvent.keyDown(inner, { key: ' ' });

  expect(notPrevented).toBe(true);
  expect(inner.closest('[aria-expanded]')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

it('uses isOpen only as the initial state', () => {
  renderAccordion({ isOpen: true, backgroundColor: 'rgb(255, 0, 0)' });
  const toggle = screen.getByRole('button');
  const container = screen.getByTestId('container');
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(container).toHaveStyle({ background: 'rgb(255, 0, 0)' });

  fireEvent.click(toggle);

  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(container).toHaveStyle({ background: 'transparent' });
});

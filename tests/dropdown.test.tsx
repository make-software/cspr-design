import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from 'styled-components';
import { themeConfig } from '../src/lib/theme-config';
import Dropdown from '../src/lib/components/dropdown/dropdown';
import SearchableDropdown from '../src/lib/components/dropdown-with-search/searchable-dropdown';

afterEach(cleanup);

const items = [{ value: 'one', label: 'One' }];

it('closes the dropdown when the arrow is clicked after opening the trigger', async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(
    <ThemeProvider theme={themeConfig.light}>
      <Dropdown items={items} value={items[0]} onSelect={onSelect} />
    </ThemeProvider>,
  );

  const trigger = screen.getByRole('button', { name: 'open menu' });
  await user.click(trigger);
  expect(screen.getByRole('option')).toBeVisible();
  await user.click(trigger.querySelector('[role="img"]')!);
  expect(screen.queryByRole('option')).toBeNull();
  expect(onSelect).not.toHaveBeenCalled();
});

it('toggles the searchable dropdown with the arrow while input clicks keep it open', async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(
    <ThemeProvider theme={themeConfig.light}>
      <SearchableDropdown items={items} value={items[0]} onSelect={onSelect} />
    </ThemeProvider>,
  );

  const input = screen.getByRole('textbox');
  await user.click(input);
  await user.click(input);
  expect(screen.getByText('One')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Close menu' }));
  expect(screen.getByText('One')).not.toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(screen.getByText('One')).toBeVisible();
  expect(onSelect).not.toHaveBeenCalled();
});

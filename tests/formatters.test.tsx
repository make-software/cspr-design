import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  formatTimestamp,
  formatTimestampAge,
} from '../src/lib/utils/formatters';

const value = '2024-01-15T12:00:00.000Z';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2024-01-15T14:00:00.000Z'));
});

afterEach(() => {
  vi.useRealTimers();
});

it('formats timestamps in English by default', () => {
  expect(formatTimestamp(value)).toMatch(/^Jan 15, 2024/);
  expect(formatTimestampAge(value)).toBe('2 hr ago');
});

it('formats timestamps in the given locale', () => {
  expect(formatTimestamp(value, 'uk')).toMatch(/січ/);
  expect(formatTimestampAge(value, 'uk')).toBe('2 год тому');
});

import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { formatTimestampAge } from '../src/lib/utils/formatters';

vi.mock('../src/lib/utils/detect-browser', () => ({
  isBrowserSupportRelativeDateFormat: false,
}));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2024-01-15T14:00:00.000Z'));
});

afterEach(() => {
  vi.useRealTimers();
});

it('falls back to English for an unbundled locale without Intl.RelativeTimeFormat', () => {
  expect(formatTimestampAge('2024-01-15T12:00:00.000Z', 'de')).toBe(
    '2 hours ago',
  );
});

import { formatDisplayDate, fromIsoDate, toIsoDate, todayIsoDate } from './date';

describe('date helpers', () => {
  it('round-trips a local date as YYYY-MM-DD', () => {
    const date = new Date(2026, 9, 8);

    expect(toIsoDate(date)).toBe('2026-10-08');
    expect(toIsoDate(fromIsoDate('2026-10-08'))).toBe('2026-10-08');
  });

  it('formats the display date in English', () => {
    expect(formatDisplayDate('2026-10-08')).toBe('Oct 8, 2026');
  });

  it('formats today as YYYY-MM-DD', () => {
    expect(todayIsoDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

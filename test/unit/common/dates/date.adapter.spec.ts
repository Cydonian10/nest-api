import { describe, expect, it } from 'vitest';
import { DateAdapter } from '../../../../src/common/dates/date.adapter.js';

describe('DateAdapter', () => {
  it('cuenta años completos según la fecha UTC', () => {
    expect(
      DateAdapter.fullYearsSince(
        '2020-06-15',
        new Date('2024-06-14T23:59:59Z'),
      ),
    ).toBe(3);
    expect(
      DateAdapter.fullYearsSince(
        '2020-06-15',
        new Date('2024-06-15T00:00:00Z'),
      ),
    ).toBe(4);
  });
  it('maneja aniversarios de fechas bisiestas y fechas futuras', () => {
    expect(
      DateAdapter.fullYearsSince(
        '2020-02-29',
        new Date('2023-02-28T12:00:00Z'),
      ),
    ).toBe(2);
    expect(
      DateAdapter.fullYearsSince(
        '2020-02-29',
        new Date('2023-03-01T12:00:00Z'),
      ),
    ).toBe(3);
    expect(
      DateAdapter.fullYearsSince(
        '2026-01-01',
        new Date('2024-01-01T12:00:00Z'),
      ),
    ).toBe(-2);
  });
});

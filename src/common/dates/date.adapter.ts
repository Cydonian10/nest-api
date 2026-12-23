import { differenceInYears, parseISO } from 'date-fns';

export class DateAdapter {
  /** Compares calendar dates using the current UTC date by default. */
  static fullYearsSince(date: string, now: Date = new Date()): number {
    const todayUtc = now.toISOString().slice(0, 10);
    return differenceInYears(parseISO(todayUtc), parseISO(date));
  }
}

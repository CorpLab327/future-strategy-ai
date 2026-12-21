// Shenzhen R&D Center tour rules, shared by the booking page and the booking function.
// Tours run Monday to Friday, 11:00–17:00 China time, never on a mainland China public holiday.

/** Start times of the one-hour visits; the last one ends at 17:00. */
export const TOUR_SLOTS = ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00"] as const;

/** Official mainland China public holidays (State Council notice 国办发明电〔2026〕10号 for 2027). */
export const CN_PUBLIC_HOLIDAYS: readonly string[] = [
  "2027-01-01", "2027-01-02", "2027-01-03",
  "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-11", "2027-02-12", "2027-02-13",
  "2027-04-03", "2027-04-04", "2027-04-05",
  "2027-05-01", "2027-05-02", "2027-05-03", "2027-05-04", "2027-05-05",
  "2027-06-09",
  "2027-09-15",
  "2027-10-01", "2027-10-02", "2027-10-03", "2027-10-04", "2027-10-05", "2027-10-06", "2027-10-07",
];

/** Bookings stop at the last date covered by a published holiday calendar. */
export const TOUR_LAST_DATE = "2027-12-31";

export type TourDateError = "format" | "past" | "too_far" | "weekend" | "holiday";

/** Today's date in China (YYYY-MM-DD). */
export const chinaToday = (now: Date = new Date()): string =>
  new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 10);

/** Why a date (YYYY-MM-DD) cannot be booked, or null when it can. The earliest bookable day is tomorrow in China. */
export function tourDateError(date: string, today: string = chinaToday()): TourDateError | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "format";
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) return "format";
  if (date <= today) return "past";
  if (date > TOUR_LAST_DATE) return "too_far";
  const day = d.getUTCDay();
  if (day === 0 || day === 6) return "weekend";
  if (CN_PUBLIC_HOLIDAYS.includes(date)) return "holiday";
  return null;
}

export const isTourSlot = (time: string): boolean => (TOUR_SLOTS as readonly string[]).includes(time);

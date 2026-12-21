import { describe, expect, it } from "vitest";
import { chinaToday, isTourSlot, tourDateError } from "../../supabase/functions/_shared/tour-availability";

const today = "2026-12-21";

describe("Shenzhen R&D Center tour availability", () => {
  it("accepts Monday to Friday and refuses weekends", () => {
    expect(tourDateError("2026-12-22", today)).toBeNull(); // Tuesday
    expect(tourDateError("2026-12-25", today)).toBeNull(); // Friday, not a China public holiday
    expect(tourDateError("2026-12-26", today)).toBe("weekend");
    expect(tourDateError("2026-12-27", today)).toBe("weekend");
  });

  it("refuses China public holidays that fall on weekdays", () => {
    for (const d of ["2027-01-01", "2027-02-08", "2027-04-05", "2027-05-04", "2027-06-09", "2027-09-15", "2027-10-06"]) {
      expect(tourDateError(d, today)).toBe("holiday");
    }
    expect(tourDateError("2027-02-15", today)).toBeNull(); // first Monday after Spring Festival
  });

  it("refuses weekends even when they are make-up working days in China", () => {
    expect(tourDateError("2027-01-31", today)).toBe("weekend");
    expect(tourDateError("2027-10-09", today)).toBe("weekend");
  });

  it("refuses today, past dates, dates beyond the published calendar and invalid dates", () => {
    expect(tourDateError(today, today)).toBe("past");
    expect(tourDateError("2026-12-18", today)).toBe("past");
    expect(tourDateError("2028-01-03", today)).toBe("too_far");
    expect(tourDateError("2027-02-30", today)).toBe("format");
  });

  it("offers visits only between 11am and 5pm", () => {
    expect(isTourSlot("11:00")).toBe(true);
    expect(isTourSlot("16:00")).toBe(true);
    expect(isTourSlot("10:00")).toBe(false);
    expect(isTourSlot("17:00")).toBe(false);
  });

  it("uses the China date, not the visitor's", () => {
    expect(chinaToday(new Date("2026-12-21T17:30:00Z"))).toBe("2026-12-22");
  });
});

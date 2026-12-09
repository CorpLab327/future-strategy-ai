import { describe, expect, it } from "vitest";
import { HERO_FINAL_START_SECONDS, HERO_INTRO_SECONDS, HERO_SKETCH_SHEETS } from "./heroSketchbook";

describe("home hero sketchbook", () => {
  it("shows the nine requested product studies in order", () => {
    expect(HERO_SKETCH_SHEETS.map((sheet) => sheet.id)).toEqual([
      "wearable", "glasses", "speaker", "companion", "drone", "joint", "handheld", "kiosk", "board",
    ]);
  });

  it("uses fast, gently accelerating sheet turns", () => {
    expect(HERO_SKETCH_SHEETS).toHaveLength(9);
    HERO_SKETCH_SHEETS.forEach((sheet, index) => {
      expect(sheet.duration).toBeGreaterThanOrEqual(0.15);
      expect(sheet.duration).toBeLessThanOrEqual(0.25);
      if (index > 0) {
        expect(sheet.delay).toBeGreaterThan(HERO_SKETCH_SHEETS[index - 1].delay);
        expect(sheet.duration).toBeLessThanOrEqual(HERO_SKETCH_SHEETS[index - 1].duration);
      }
    });
  });

  it("settles into the composite within a 2.85 second intro", () => {
    const lastSheet = HERO_SKETCH_SHEETS[HERO_SKETCH_SHEETS.length - 1];
    expect(lastSheet.delay + lastSheet.duration).toBeLessThan(HERO_FINAL_START_SECONDS);
    expect(HERO_FINAL_START_SECONDS).toBe(1.65);
    expect(HERO_INTRO_SECONDS).toBe(2.85);
  });
});

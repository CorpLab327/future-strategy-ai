import { describe, expect, it } from "vitest";
import {
  HERO_FINAL_START_SECONDS,
  HERO_INTRO_SECONDS,
  HERO_REPLAY_DURATION_MS,
  HERO_REPLAY_INTERVAL_MS,
  HERO_REPLAY_SHEETS,
  HERO_SKETCH_SHEETS,
} from "./heroSketchbook";

describe("home hero sketchbook", () => {
  it("shows the eleven requested product studies in order with three robot studies", () => {
    expect(HERO_SKETCH_SHEETS.map((sheet) => sheet.id)).toEqual([
      "wearable", "companion", "glasses", "joint", "speaker", "humanoid", "drone", "handheld", "quadruped", "kiosk", "board",
    ]);
    expect(HERO_SKETCH_SHEETS.filter((sheet) => ["companion", "humanoid", "quadruped"].includes(sheet.id))).toHaveLength(3);
  });

  it("uses fast, accelerating sheet turns", () => {
    expect(HERO_SKETCH_SHEETS).toHaveLength(11);
    HERO_SKETCH_SHEETS.forEach((sheet, index) => {
      expect(sheet.duration).toBeGreaterThanOrEqual(0.15);
      expect(sheet.duration).toBeLessThanOrEqual(0.25);
      if (index > 0) {
        expect(sheet.delay).toBeGreaterThan(HERO_SKETCH_SHEETS[index - 1].delay);
        expect(sheet.duration).toBeLessThan(HERO_SKETCH_SHEETS[index - 1].duration);
      }
    });
  });

  it("settles into the composite within a 3.3 second intro", () => {
    const lastSheet = HERO_SKETCH_SHEETS[HERO_SKETCH_SHEETS.length - 1];
    expect(lastSheet.delay + lastSheet.duration).toBe(HERO_FINAL_START_SECONDS);
    expect(HERO_FINAL_START_SECONDS).toBe(2.04);
    expect(HERO_INTRO_SECONDS).toBe(3.3);
  });

  it("replays three quick sheets including a robot after twelve seconds", () => {
    expect(HERO_REPLAY_SHEETS).toEqual(["glasses", "humanoid", "board"]);
    expect(HERO_REPLAY_INTERVAL_MS).toBe(12_000);
    expect(HERO_REPLAY_DURATION_MS).toBeLessThan(1_000);
  });
});

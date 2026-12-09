import { describe, expect, it } from "vitest";
import {
  HERO_FINAL_START_SECONDS,
  HERO_INTRO_SECONDS,
  HERO_REPLAY_DURATION_MS,
  HERO_REPLAY_INTERVAL_MS,
  HERO_REPLAY_SHEETS,
  HERO_SKETCH_SHEETS,
} from "./heroSketchbook";

const ROBOT_SHEETS = ["humanoid", "joint", "quadruped"];

describe("home hero sketchbook", () => {
  it("shows thirteen physical-AI studies with three robot studies separated by devices", () => {
    expect(HERO_SKETCH_SHEETS.map((sheet) => sheet.id)).toEqual([
      "pendant", "humanoid", "glasses", "ring", "joint", "hub", "handheld", "edge", "quadruped", "sensor", "kiosk", "drone", "board",
    ]);
    expect(HERO_SKETCH_SHEETS.filter((sheet) => ROBOT_SHEETS.includes(sheet.id))).toHaveLength(3);
    HERO_SKETCH_SHEETS.forEach((sheet, index) => {
      if (index === 0 || !ROBOT_SHEETS.includes(sheet.id)) return;
      expect(ROBOT_SHEETS.includes(HERO_SKETCH_SHEETS[index - 1].id)).toBe(false);
    });
  });

  it("uses fast, accelerating sheet turns within the existing intro", () => {
    expect(HERO_SKETCH_SHEETS).toHaveLength(13);
    HERO_SKETCH_SHEETS.forEach((sheet, index) => {
      expect(sheet.duration).toBeGreaterThanOrEqual(0.15);
      expect(sheet.duration).toBeLessThanOrEqual(0.20);
      if (index > 0) {
        expect(sheet.delay).toBeGreaterThan(HERO_SKETCH_SHEETS[index - 1].delay);
        expect(sheet.duration).toBeLessThanOrEqual(HERO_SKETCH_SHEETS[index - 1].duration);
      }
    });
    expect(HERO_SKETCH_SHEETS[0].duration).toBeGreaterThan(HERO_SKETCH_SHEETS[HERO_SKETCH_SHEETS.length - 1].duration);
  });

  it("keeps the composite arrival and 3.3 second intro unchanged", () => {
    const lastSheet = HERO_SKETCH_SHEETS[HERO_SKETCH_SHEETS.length - 1];
    expect(lastSheet.delay + lastSheet.duration).toBe(HERO_FINAL_START_SECONDS);
    expect(HERO_FINAL_START_SECONDS).toBe(2.04);
    expect(HERO_INTRO_SECONDS).toBe(3.3);
  });

  it("keeps the twelve-second replay and derives its unchanged 720 millisecond duration", () => {
    expect(HERO_REPLAY_SHEETS).toEqual(["glasses", "humanoid", "board"]);
    expect(HERO_REPLAY_INTERVAL_MS).toBe(12_000);
    expect(HERO_REPLAY_DURATION_MS).toBe(720);
  });
});

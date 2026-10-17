import { describe, expect, it } from "vitest";
import { heroStageAt, HERO_DURATION } from "./heroStages";

describe("assembly film stage synchronization", () => {
  it("covers the five stages in the 14.5 second loop", () => {
    expect(HERO_DURATION).toBe(14.5);
    expect([0, 2, 4.5, 7, 10].map(heroStageAt)).toEqual([0, 1, 2, 3, 4]);
    expect(heroStageAt(14.4)).toBe(4);
    expect(heroStageAt(14.5)).toBe(0);
  });
});
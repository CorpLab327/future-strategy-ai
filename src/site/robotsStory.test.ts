import { describe, expect, it } from "vitest";
import { ROBOT_JOURNEY as journey } from "./robotsStory";

describe("Approved robot journey commitments", () => {
  it("quotes within five days", () => expect(journey.quoteDays).toBe(5));
  it("allows two weeks for discovery", () => expect(journey.discoveryWeeks).toBe(2));
  it("allows three weeks for design", () => expect(journey.designWeeks).toBe(3));
  it("targets approximately twelve weeks for a prototype", () => expect(journey.prototypeWeeksApprox).toBe(12));
  it("allows four weeks for validation", () => expect(journey.validationWeeks).toBe(4));
  it("allows eight weeks for the pilot", () => expect(journey.pilotWeeks).toBe(8));
  it("starts the first run at fifty units", () => expect(journey.firstRunMinimum).toBe(50));
  it("starts subsequent runs at two hundred units", () => expect(journey.subsequentRunMinimum).toBe(200));
  it("uses the supplied 450-plus store proof", () => expect(journey.storesMinimum).toBe(450));
});
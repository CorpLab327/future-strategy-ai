import { expect, it } from "vitest";
import { HARDWARE_PROTOTYPE_WEEKS } from "./hardwareTerms";

it("sets the homepage first working prototype estimate to thirteen weeks", () => {
  expect(HARDWARE_PROTOTYPE_WEEKS).toBe(13);
});
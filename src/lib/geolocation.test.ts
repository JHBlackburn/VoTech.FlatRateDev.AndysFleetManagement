import { describe, expect, it } from "vitest";
import { buildDeniedGeolocationFallback } from "./geolocation";
import demoData from "../data/demoData.json";
import type { LocationSeed } from "../types";

describe("geolocation fallback", () => {
  it("falls back to the Southside demo location when permission is denied", () => {
    const fallback = buildDeniedGeolocationFallback(demoData.locations.seedCurrentLocation as LocationSeed);

    expect(fallback.source).toBe("fallback");
    expect(fallback.location.address).toContain("Jacksonville");
    expect(fallback.message).toContain("Southside demo location");
  });
});

import { describe, expect, it } from "vitest";
import { getRentalDeliveryCopy } from "./rental";

describe("rental copy", () => {
  it("adapts Enterprise wording by destination", () => {
    expect(getRentalDeliveryCopy("hotel")).toBe("Enterprise rental delivered to your hotel");
    expect(getRentalDeliveryCopy("home")).toBe("Enterprise rental delivered to your home");
    expect(getRentalDeliveryCopy("work")).toBe("Enterprise rental delivered to your office");
  });
});

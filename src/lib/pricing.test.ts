import { describe, expect, it } from "vitest";
import { applyMembershipDiscount, calculatePricing } from "./pricing";

describe("pricing", () => {
  it("calculates the rescue bundle summary", () => {
    const summary = calculatePricing({
      dispatchFee: 99,
      hotelRate: 179,
      ridePrice: 34,
      rentalDailyRate: 72,
      rentalDeliveryFee: 39,
      taxesAndFees: 22
    });

    expect(summary.subtotal).toBe(423);
    expect(summary.taxesAndFees).toBe(22);
    expect(summary.total).toBe(445);
    expect(summary.lineItems[0]).toMatchObject({
      label: "Andy's Concierge Dispatch",
      required: true
    });
  });

  it("applies the Andy's+ membership discount", () => {
    expect(applyMembershipDiscount(400, 50)).toBe(200);

    const summary = calculatePricing({
      dispatchFee: 99,
      hotelRate: 179,
      taxesAndFees: 22,
      membershipDiscountPercent: 50,
      applyMembershipDiscount: true
    });

    expect(summary.discount).toBe(139);
    expect(summary.total).toBe(161);
  });
});

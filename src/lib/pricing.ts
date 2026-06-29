import type { PricingInput, PricingLineItem, PricingSummary } from "../types";

export function applyMembershipDiscount(subtotal: number, percent: number): number {
  if (percent <= 0) {
    return 0;
  }

  return Math.round(subtotal * (percent / 100));
}

export function calculatePricing(input: PricingInput): PricingSummary {
  const lineItems: PricingLineItem[] = [
    {
      label: "Andy's Concierge Dispatch",
      amount: input.dispatchFee,
      required: true
    }
  ];

  if (typeof input.hotelRate === "number") {
    lineItems.push({ label: "Hotel reservation", amount: input.hotelRate });
  }

  if (typeof input.ridePrice === "number") {
    lineItems.push({ label: "Rideshare", amount: input.ridePrice });
  }

  if (typeof input.rentalDailyRate === "number") {
    lineItems.push({ label: "Enterprise rental day one", amount: input.rentalDailyRate });
  }

  if (typeof input.rentalDeliveryFee === "number") {
    lineItems.push({ label: "Enterprise delivery", amount: input.rentalDeliveryFee });
  }

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const discount = input.applyMembershipDiscount
    ? applyMembershipDiscount(subtotal, input.membershipDiscountPercent ?? 0)
    : 0;
  const total = Math.max(0, subtotal - discount + input.taxesAndFees);

  return {
    lineItems,
    subtotal,
    taxesAndFees: input.taxesAndFees,
    discount,
    total
  };
}

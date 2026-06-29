import type { WaitOption } from "../types";

export function getRentalDeliveryCopy(waitOption: WaitOption): string {
  const destination = {
    hotel: "your hotel",
    home: "your home",
    work: "your office"
  }[waitOption];

  return `Enterprise rental delivered to ${destination}`;
}

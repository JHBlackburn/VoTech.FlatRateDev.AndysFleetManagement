import demoData from "../data/demoData.json";
import { buildDeniedGeolocationFallback } from "../lib/geolocation";
import type { Hotel, LocationSeed, RentalOption, RideQuote, RideProviderId, WaitOption } from "../types";

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function requestCurrentLocation(): Promise<LocationSeed> {
  await delay(450);
  const fallback = demoData.locations.seedCurrentLocation as LocationSeed;

  if (!("geolocation" in navigator)) {
    return buildDeniedGeolocationFallback(fallback).location;
  }

  try {
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error("Timed out")), 1200);
      navigator.geolocation.getCurrentPosition(
        (value) => {
          window.clearTimeout(timeout);
          resolve(value);
        },
        (error) => {
          window.clearTimeout(timeout);
          reject(error);
        },
        { enableHighAccuracy: false, timeout: 1000, maximumAge: 60_000 }
      );
    });

    return {
      label: "Current Location",
      address: "Current browser location near Jacksonville",
      latitude: Number(position.coords.latitude.toFixed(4)),
      longitude: Number(position.coords.longitude.toFixed(4))
    };
  } catch {
    return buildDeniedGeolocationFallback(fallback).location;
  }
}

export async function lookupHotels(): Promise<Hotel[]> {
  await delay(650);
  return demoData.hotels as Hotel[];
}

export async function fetchRideQuotes(waitOption: WaitOption): Promise<Record<RideProviderId, RideQuote>> {
  await delay(950);
  return demoData.rideshareQuotes[waitOption] as Record<RideProviderId, RideQuote>;
}

export async function fetchRentalOptions(): Promise<RentalOption[]> {
  await delay(750);
  return demoData.rentalOptions as RentalOption[];
}

export async function processDemoCheckout(): Promise<{ confirmationId: string }> {
  await delay(900);
  return { confirmationId: demoData.incidentTemplate.rescueId };
}

export async function sendMembershipMagicLink(): Promise<string> {
  await delay(300);
  return demoData.membershipOffer.postCheckoutToast;
}

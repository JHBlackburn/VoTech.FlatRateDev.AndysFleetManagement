import type { LocationSeed } from "../types";

export interface GeolocationFallback {
  location: LocationSeed;
  message: string;
  source: "browser" | "fallback";
}

export function buildDeniedGeolocationFallback(location: LocationSeed): GeolocationFallback {
  return {
    location,
    source: "fallback",
    message: "Location permission was unavailable, so we loaded the Southside demo location."
  };
}

export function browserPositionToLocation(position: GeolocationPosition): LocationSeed {
  return {
    label: "Current Location",
    address: "Current browser location",
    latitude: Number(position.coords.latitude.toFixed(4)),
    longitude: Number(position.coords.longitude.toFixed(4))
  };
}

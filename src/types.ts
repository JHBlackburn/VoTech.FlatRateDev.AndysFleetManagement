export type StatusValue = "complete" | "current" | "upcoming";

export type WaitOption = "hotel" | "home" | "work";

export type RideProviderId = "uber" | "lyft";

export type MembershipAction = "join" | "send_link" | "decline";

export interface LocationSeed {
  label: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface DemoUser {
  id: string;
  type: "guest" | "fleet_manager";
  name: string;
  email: string;
  phone: string;
  company: string;
  membershipStatus: "none" | "andys_plus";
  defaultVehicleId?: string;
  savedDestinations?: {
    home: string;
    work: string;
  };
}

export interface VehicleDetails {
  year: number;
  make: string;
  model: string;
  color: string;
  plate: string;
  unitNumber: string;
  company: string;
  trailerBranding: string;
  issueDescription: string;
}

export interface Hotel {
  id: string;
  name: string;
  brand: string;
  address: string;
  phone: string;
  distanceMiles: number;
  nightlyRate: number;
  roomType: string;
  availability: string;
  petFriendly: boolean;
}

export interface RideQuote {
  provider: string;
  serviceLevel: string;
  price: number;
  etaMinutes: number;
  status: string;
}

export interface RentalOption {
  id: string;
  provider: string;
  vehicleClass: string;
  dailyRate: number;
  deliveryFee: number;
  estimatedDeliveryHours: number;
  status: string;
}

export interface CheckoutInfo {
  name: string;
  phone: string;
  email: string;
  company: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  zip: string;
}

export interface PhotoMeta {
  slot: string;
  fileName: string;
  previewUrl?: string;
}

export interface RescueDraft {
  location?: LocationSeed;
  manualAddress: string;
  safetyStatus: string;
  vehicle: VehicleDetails;
  photos: PhotoMeta[];
  authUserId: string;
  waitOption: WaitOption;
  destinationAddress: string;
  selectedHotelId?: string;
  selectedRideProvider?: RideProviderId;
  selectedRentalId?: string;
  checkout: CheckoutInfo;
  membershipAction: MembershipAction;
  membershipSignupType: "owner_operator" | "company";
  confirmationId: string;
}

export interface PricingInput {
  dispatchFee: number;
  hotelRate?: number;
  ridePrice?: number;
  rentalDailyRate?: number;
  rentalDeliveryFee?: number;
  taxesAndFees: number;
  membershipDiscountPercent?: number;
  applyMembershipDiscount?: boolean;
}

export interface PricingLineItem {
  label: string;
  amount: number;
  required?: boolean;
}

export interface PricingSummary {
  lineItems: PricingLineItem[];
  subtotal: number;
  taxesAndFees: number;
  discount: number;
  total: number;
}

export interface TrackerMilestone {
  code: string;
  label: string;
  status: StatusValue;
  timestamp: string | null;
}

export interface TrackerBranch {
  id: string;
  title: string;
  summary: string;
  milestones: TrackerMilestone[];
}

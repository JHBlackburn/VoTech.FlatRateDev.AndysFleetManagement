import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Car,
  CheckCircle2,
  CreditCard,
  Home,
  Hotel as HotelIcon,
  Loader2,
  LogIn,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RefreshCcw,
  ShieldAlert,
  Truck,
  Upload,
  UserRound
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import FormField from "../components/FormField";
import ImStuckHero from "../components/ImStuckHero";
import ProgressStepper from "../components/ProgressStepper";
import Toast from "../components/Toast";
import { assetConfig } from "../config/assets";
import demoData from "../data/demoData.json";
import { formatCurrency } from "../lib/format";
import { calculatePricing } from "../lib/pricing";
import { getRentalDeliveryCopy } from "../lib/rental";
import {
  fetchRentalOptions,
  fetchRideQuotes,
  lookupHotels,
  processDemoCheckout,
  requestCurrentLocation,
  sendMembershipMagicLink
} from "../services/mockIntegrations";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type {
  CheckoutInfo,
  DemoUser,
  Hotel,
  LocationSeed,
  PhotoMeta,
  RentalOption,
  RescueDraft,
  RideProviderId,
  RideQuote,
  VehicleDetails,
  WaitOption
} from "../types";

const steps = [
  "Location",
  "Safety",
  "Vehicle",
  "Photos",
  "Sign in",
  "Dispatch",
  "Concierge",
  "Checkout",
  "Andy's+",
  "Confirm"
];

const safetyOptions = [
  "Yes, I'm safe",
  "I'm roadside / need help fast",
  "I'm blocking traffic",
  "I'm not with the vehicle"
];

const photoSlots = ["Dashboard light", "Tire / leak / damage", "Truck exterior", "Trailer / logo / unit number"];

const defaultVehicle = demoData.vehicles.find((vehicle) => vehicle.id === "veh-transit-17")!;
const defaultUser = demoData.users.find((user) => user.id === "user-sarah-jenkins") as DemoUser;
const mockCard = demoData.mockCard;

function vehicleFromSeed(): VehicleDetails {
  return {
    year: defaultVehicle.year,
    make: defaultVehicle.make,
    model: defaultVehicle.model,
    color: defaultVehicle.color,
    plate: defaultVehicle.plate,
    unitNumber: defaultVehicle.unitNumber,
    company: defaultUser.company,
    trailerBranding: defaultVehicle.trailerBranding,
    issueDescription: "Overheating, steam from engine bay, possible cooling issue"
  };
}

function checkoutFromUser(user: DemoUser = defaultUser): CheckoutInfo {
  return {
    name: user.name || "Sarah Jenkins",
    phone: user.phone || "(904) 555-0148",
    email: user.email || "sarah.jenkins@floridawidecoldchain.com",
    company: user.company || "Florida Wide Cold Chain Transfer, LLC",
    cardholderName: mockCard.cardholderName,
    cardNumber: mockCard.cardNumber,
    expiry: mockCard.expiry,
    cvv: mockCard.cvv,
    zip: mockCard.zip
  };
}

function createDefaultDraft(): RescueDraft {
  return {
    manualAddress: "",
    safetyStatus: "",
    vehicle: vehicleFromSeed(),
    photos: [],
    authUserId: "guest",
    waitOption: "hotel",
    destinationAddress: demoData.locations.seedCurrentLocation.address,
    selectedHotelId: undefined,
    selectedRideProvider: undefined,
    selectedRentalId: undefined,
    checkout: checkoutFromUser(),
    membershipAction: "decline",
    membershipSignupType: "company",
    confirmationId: demoData.incidentTemplate.rescueId
  };
}

function getDestinationLabel(waitOption: WaitOption): string {
  return {
    hotel: "selected hotel",
    home: "home",
    work: "office"
  }[waitOption];
}

export default function ImStuckPage() {
  const navigate = useNavigate();
  const [draft, setDraft] = useLocalStorage<RescueDraft>("andys-im-stuck-draft", createDefaultDraft());
  const [step, setStep] = useLocalStorage<number>("andys-im-stuck-step", 0);
  const [manualMode, setManualMode] = useState(false);
  const [toast, setToast] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [hotelsLoading, setHotelsLoading] = useState(false);
  const [ridesLoading, setRidesLoading] = useState(false);
  const [rentalLoading, setRentalLoading] = useState(false);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [rideQuotes, setRideQuotes] = useState<Record<RideProviderId, RideQuote> | null>(null);
  const [rentalOptions, setRentalOptions] = useState<RentalOption[]>([]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => setToast(""), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (step !== 6) {
      return;
    }

    let active = true;
    setHotelsLoading(true);
    setRidesLoading(true);
    setRentalLoading(true);

    lookupHotels().then((result) => {
      if (!active) {
        return;
      }
      setHotels(result.slice(0, 3));
      setHotelsLoading(false);
    });

    fetchRideQuotes(draft.waitOption).then((result) => {
      if (!active) {
        return;
      }
      setRideQuotes(result);
      setRidesLoading(false);
    });

    fetchRentalOptions().then((result) => {
      if (!active) {
        return;
      }
      setRentalOptions(result);
      setRentalLoading(false);
    });

    return () => {
      active = false;
    };
  }, [draft.waitOption, step]);

  const selectedHotel = useMemo(
    () =>
      (hotels.length ? hotels : demoData.hotels).find((hotel) => hotel.id === draft.selectedHotelId) as
        | Hotel
        | undefined,
    [draft.selectedHotelId, hotels]
  );

  const selectedRide = useMemo(() => {
    if (!draft.selectedRideProvider || !rideQuotes) {
      return undefined;
    }

    return rideQuotes[draft.selectedRideProvider];
  }, [draft.selectedRideProvider, rideQuotes]);

  const selectedRental = useMemo(() => {
    const options = rentalOptions.length ? rentalOptions : (demoData.rentalOptions as RentalOption[]);
    return options.find((option) => option.id === draft.selectedRentalId);
  }, [draft.selectedRentalId, rentalOptions]);

  const pricing = useMemo(
    () =>
      calculatePricing({
        dispatchFee: demoData.pricingDefaults.andysConciergeDispatch,
        hotelRate: selectedHotel?.nightlyRate,
        ridePrice: selectedRide?.price,
        rentalDailyRate: selectedRental?.dailyRate,
        rentalDeliveryFee: selectedRental?.deliveryFee,
        taxesAndFees: demoData.pricingDefaults.taxesAndFees,
        membershipDiscountPercent: demoData.pricingDefaults.membershipDiscountPercent,
        applyMembershipDiscount: draft.membershipAction === "join"
      }),
    [draft.membershipAction, selectedHotel, selectedRental, selectedRide]
  );

  function setLocation(location: LocationSeed) {
    setDraft((current) => ({
      ...current,
      location,
      manualAddress: location.address,
      destinationAddress: current.waitOption === "hotel" ? location.address : current.destinationAddress
    }));
  }

  async function handleShareLocation() {
    setLocationLoading(true);
    const location = await requestCurrentLocation();
    setLocation(location);
    setLocationLoading(false);
  }

  function handleDemoLocation() {
    setLocation(demoData.locations.seedCurrentLocation as LocationSeed);
  }

  function handleManualAddress() {
    if (!draft.manualAddress.trim()) {
      return;
    }

    setLocation({
      label: "Manual Address",
      address: draft.manualAddress,
      latitude: demoData.locations.seedCurrentLocation.latitude,
      longitude: demoData.locations.seedCurrentLocation.longitude
    });
  }

  function applyAuthUser(userId: string) {
    const user = demoData.users.find((item) => item.id === userId) as DemoUser | undefined;
    if (!user || user.id === "guest") {
      setDraft((current) => ({ ...current, authUserId: "guest" }));
      setStep(5);
      return;
    }

    const userVehicle = demoData.vehicles.find((vehicle) => vehicle.id === user.defaultVehicleId) ?? defaultVehicle;
    setDraft((current) => ({
      ...current,
      authUserId: user.id,
      checkout: checkoutFromUser(user),
      vehicle: {
        ...current.vehicle,
        year: userVehicle.year,
        make: userVehicle.make,
        model: userVehicle.model,
        color: userVehicle.color,
        plate: userVehicle.plate,
        unitNumber: userVehicle.unitNumber,
        company: user.company,
        trailerBranding: userVehicle.trailerBranding
      },
      destinationAddress: user.savedDestinations?.home ?? current.destinationAddress
    }));
    setStep(5);
  }

  function updateVehicle(field: keyof VehicleDetails, value: string) {
    setDraft((current) => ({
      ...current,
      vehicle: {
        ...current.vehicle,
        [field]: field === "year" ? Number(value) : value
      }
    }));
  }

  function updateCheckout(field: keyof CheckoutInfo, value: string) {
    setDraft((current) => ({
      ...current,
      checkout: {
        ...current.checkout,
        [field]: value
      }
    }));
  }

  function handlePhotoUpload(slot: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const photo: PhotoMeta = {
      slot,
      fileName: file.name,
      previewUrl: URL.createObjectURL(file)
    };

    setDraft((current) => ({
      ...current,
      photos: [...current.photos.filter((item) => item.slot !== slot), photo]
    }));
  }

  function selectWaitOption(waitOption: WaitOption) {
    setDraft((current) => {
      const destinationAddress =
        waitOption === "home"
          ? demoData.locations.demoHomeLocation.address
          : waitOption === "work"
            ? demoData.locations.demoWorkLocation.address
            : current.location?.address ?? demoData.locations.seedCurrentLocation.address;

      return {
        ...current,
        waitOption,
        destinationAddress,
        selectedHotelId: waitOption === "hotel" ? current.selectedHotelId : undefined,
        selectedRideProvider: undefined,
        selectedRentalId: undefined
      };
    });
  }

  async function handleSendMembershipLink() {
    setDraft((current) => ({ ...current, membershipAction: "send_link" }));
    const message = await sendMembershipMagicLink();
    setToast(message);
  }

  async function handleCheckout() {
    setCheckoutLoading(true);
    const result = await processDemoCheckout();
    setDraft((current) => ({ ...current, confirmationId: result.confirmationId }));
    window.localStorage.setItem(
      `andys-rescue-${result.confirmationId}`,
      JSON.stringify({
        rescueId: result.confirmationId,
        draft,
        total: pricing.total
      })
    );
    setCheckoutLoading(false);
    setStep(9);
  }

  function resetDemo() {
    setDraft(createDefaultDraft());
    setStep(0);
    setManualMode(false);
    window.localStorage.removeItem(`andys-rescue-${demoData.incidentTemplate.rescueId}`);
  }

  function back() {
    setStep(Math.max(0, step - 1));
  }

  return (
    <div className="min-h-screen bg-[#f8faf7] text-andys-black">
      <Toast message={toast} />
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/96 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo compact />
          <div className="flex items-center gap-2">
            {import.meta.env.DEV ? (
              <Link
                to={`/rescue/${draft.confirmationId}`}
                className="hidden rounded border border-neutral-300 px-3 py-2 text-xs font-black uppercase tracking-normal text-neutral-700 hover:bg-neutral-100 sm:inline-flex"
              >
                Skip to Tracker
              </Link>
            ) : null}
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-2 rounded border border-neutral-300 px-3 py-2 text-xs font-black uppercase tracking-normal text-neutral-700 hover:bg-neutral-100"
            >
              <RefreshCcw aria-hidden="true" className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
        <ProgressStepper steps={steps} currentStep={Math.min(step, steps.length - 1)} />
      </header>

      <main>
        {step === 0 ? (
          <section>
            <ImStuckHero
              imageSrc={assetConfig.imStuckHeroImage}
              title="Andy's gets you unstuck."
              subtitle="Share your location and Andy's will help coordinate the truck, your ride, and where you wait."
              primaryActionLabel="Share My Location"
              onPrimaryAction={handleShareLocation}
              secondaryActionLabel="Enter Address Instead"
              onSecondaryAction={() => setManualMode(true)}
              loading={locationLoading}
            />
            <WizardShell
              eyebrow="Step 1"
              title="Share location"
              description="Progress starts as soon as we know where the disabled vehicle is."
            >
              <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={handleDemoLocation}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-andys-calm px-4 py-3 text-sm font-black uppercase tracking-normal text-white hover:bg-[#1c5876]"
                  >
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                    Use Southside Demo Location
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualMode(true)}
                    className="inline-flex min-h-12 items-center justify-center rounded border border-neutral-300 bg-white px-4 py-3 text-sm font-black uppercase tracking-normal text-neutral-700 hover:bg-neutral-50"
                  >
                    Enter address manually
                  </button>
                  {manualMode ? (
                    <div className="rounded border border-neutral-200 bg-white p-4">
                      <FormField
                        label="Address"
                        value={draft.manualAddress}
                        onChange={(event) =>
                          setDraft((current) => ({ ...current, manualAddress: event.target.value }))
                        }
                        placeholder="4681 Lenoir Ave S, Jacksonville, FL 32216"
                        helper="Suggestions: Southside Blvd, JTB, Philips Hwy"
                      />
                      <button
                        type="button"
                        onClick={handleManualAddress}
                        className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded bg-andys-black px-4 py-2 text-sm font-black uppercase tracking-normal text-white hover:bg-andys-charcoal"
                      >
                        Use This Address
                      </button>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleDemoLocation}
                    className="map-grid relative h-40 overflow-hidden rounded border border-andys-calm/20 bg-[#e9f2f4] text-left"
                  >
                    <span className="absolute left-[54%] top-[43%] grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-andys-emergency text-white shadow-emergency">
                      <MapPin aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="absolute bottom-3 left-3 rounded bg-white px-3 py-2 text-xs font-black uppercase tracking-normal">
                      Drop a pin on the map
                    </span>
                  </button>
                </div>
                <LocationCard location={draft.location} />
              </div>
              <WizardActions
                nextLabel="Continue to Safety"
                onNext={() => setStep(1)}
                nextDisabled={!draft.location}
              />
            </WizardShell>
          </section>
        ) : null}

        {step === 1 ? (
          <WizardShell eyebrow="Step 2" title="Are you safe?" description="This tells dispatch how urgently to prioritize roadside support.">
            <div className="grid gap-3">
              {safetyOptions.map((option) => (
                <ChoiceButton
                  key={option}
                  selected={draft.safetyStatus === option}
                  onClick={() => setDraft((current) => ({ ...current, safetyStatus: option }))}
                  icon={option.includes("blocking") || option.includes("roadside") ? ShieldAlert : CheckCircle2}
                  title={option}
                />
              ))}
            </div>
            <WizardActions
              onBack={back}
              nextLabel="Continue to Vehicle"
              onNext={() => setStep(2)}
              nextDisabled={!draft.safetyStatus}
            />
          </WizardShell>
        ) : null}

        {step === 2 ? (
          <WizardShell eyebrow="Step 3" title="Vehicle details" description="Prefilled for the Southside demo, editable for a real driver.">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField label="Year" type="number" value={draft.vehicle.year} onChange={(event) => updateVehicle("year", event.target.value)} />
              <FormField label="Make" value={draft.vehicle.make} onChange={(event) => updateVehicle("make", event.target.value)} />
              <FormField label="Model" value={draft.vehicle.model} onChange={(event) => updateVehicle("model", event.target.value)} />
              <FormField label="Vehicle Color" value={draft.vehicle.color} onChange={(event) => updateVehicle("color", event.target.value)} />
              <FormField label="Plate or Unit Number" value={`${draft.vehicle.plate} / ${draft.vehicle.unitNumber}`} onChange={(event) => updateVehicle("plate", event.target.value)} />
              <FormField label="Company Name" value={draft.vehicle.company} onChange={(event) => updateVehicle("company", event.target.value)} />
              <FormField label="Trailer Logo / Branding" value={draft.vehicle.trailerBranding} onChange={(event) => updateVehicle("trailerBranding", event.target.value)} />
              <FormField
                label="Issue Description"
                value={draft.vehicle.issueDescription}
                onChange={(event) => updateVehicle("issueDescription", event.target.value)}
                multiline
              />
            </div>
            <WizardActions onBack={back} nextLabel="Save Vehicle Details" onNext={() => setStep(3)} />
          </WizardShell>
        ) : null}

        {step === 3 ? (
          <WizardShell eyebrow="Step 4" title="Optional photos" description="Add a quick reference photo if it helps. This is never required for the demo.">
            <div className="grid gap-4 md:grid-cols-2">
              {photoSlots.map((slot) => {
                const photo = draft.photos.find((item) => item.slot === slot);
                return (
                  <label key={slot} className="block cursor-pointer rounded border border-dashed border-neutral-300 bg-white p-4 hover:border-andys-green">
                    <span className="flex items-center gap-2 text-sm font-black uppercase tracking-normal">
                      <Upload aria-hidden="true" className="h-5 w-5 text-andys-green" />
                      {slot}
                    </span>
                    <input type="file" accept="image/*" className="sr-only" onChange={(event) => handlePhotoUpload(slot, event)} />
                    {photo ? (
                      <span className="mt-3 block rounded bg-andys-green/10 px-3 py-2 text-sm font-bold text-andys-green">
                        {photo.fileName}
                      </span>
                    ) : (
                      <span className="mt-3 block text-sm font-medium text-neutral-500">Tap to upload a photo</span>
                    )}
                  </label>
                );
              })}
            </div>
            <WizardActions onBack={back} nextLabel="Skip Photos" onNext={() => setStep(4)} />
          </WizardShell>
        ) : null}

        {step === 4 ? (
          <WizardShell eyebrow="Step 5" title="Continue your way" description="Fake auth only. Pick the path that keeps the demo moving.">
            <div className="grid gap-4 md:grid-cols-3">
              <ChoiceButton
                selected={draft.authUserId === "guest"}
                onClick={() => applyAuthUser("guest")}
                icon={UserRound}
                title="Continue as Guest"
                description="Fast checkout with only contact and card fields."
              />
              <ChoiceButton
                selected={draft.authUserId === "user-sarah-jenkins"}
                onClick={() => applyAuthUser("user-sarah-jenkins")}
                icon={LogIn}
                title="Log In"
                description="Sarah Jenkins, Florida Wide Cold Chain Transfer."
              />
              <ChoiceButton
                selected={draft.authUserId === "user-duval-plumbing"}
                onClick={() => applyAuthUser("user-duval-plumbing")}
                icon={CheckCircle2}
                title="Use Demo Account"
                description="Marcus Bell, existing Andy's+ member."
              />
            </div>
            <WizardActions onBack={back} hideNext />
          </WizardShell>
        ) : null}

        {step === 5 ? (
          <WizardShell
            eyebrow="Step 6"
            title="Andy's ETA: 90 minutes"
            description="We'll handle the truck. You get refreshed."
          >
            <div className="rounded border border-andys-yellow bg-andys-yellow/18 p-4">
              <p className="text-sm font-black uppercase tracking-normal text-andys-black">
                Mandatory line item
              </p>
              <p className="mt-1 text-2xl font-black">Andy's Concierge Dispatch: $99</p>
            </div>
            <h2 className="mt-6 text-xl font-black">Where should we send you while Andy's handles the truck?</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <ChoiceButton
                selected={draft.waitOption === "hotel"}
                onClick={() => selectWaitOption("hotel")}
                icon={HotelIcon}
                title="Hotel nearby"
                description="Recommended for the fastest demo flow."
              />
              <ChoiceButton
                selected={draft.waitOption === "home"}
                onClick={() => selectWaitOption("home")}
                icon={Home}
                title="Home"
                description={demoData.locations.demoHomeLocation.address}
              />
              <ChoiceButton
                selected={draft.waitOption === "work"}
                onClick={() => selectWaitOption("work")}
                icon={Building2}
                title="Work / Office"
                description={demoData.locations.demoWorkLocation.address}
              />
            </div>
            {draft.waitOption !== "hotel" ? (
              <div className="mt-4">
                <FormField
                  label={`${draft.waitOption === "home" ? "Home" : "Office"} destination address`}
                  value={draft.destinationAddress}
                  onChange={(event) => setDraft((current) => ({ ...current, destinationAddress: event.target.value }))}
                />
              </div>
            ) : null}
            <WizardActions onBack={back} nextLabel="Continue to Concierge" onNext={() => setStep(6)} />
          </WizardShell>
        ) : null}

        {step === 6 ? (
          <WizardShell
            eyebrow="Step 7"
            title="Concierge selections"
            description={`Options are tuned for the ${getDestinationLabel(draft.waitOption)} destination.`}
          >
            <div className="rounded border border-neutral-200 bg-white p-4">
              <p className="text-sm font-black uppercase tracking-normal text-neutral-500">Included</p>
              <p className="mt-1 text-xl font-black">Andy's Concierge Dispatch</p>
              <p className="text-sm font-bold text-andys-green">{formatCurrency(demoData.pricingDefaults.andysConciergeDispatch)}</p>
            </div>

            {draft.waitOption === "hotel" ? (
              <section className="mt-6">
                <h2 className="text-xl font-black">Hotel nearby</h2>
                <div className="mt-3 grid gap-4 lg:grid-cols-3">
                  {hotelsLoading
                    ? Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
                    : hotels.map((hotel) => (
                        <article key={hotel.id} className="rounded border border-neutral-200 bg-white p-4 shadow-sm">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-base font-black leading-6">{hotel.name}</h3>
                            {hotel.petFriendly ? (
                              <span className="rounded bg-andys-lime px-2 py-1 text-[0.7rem] font-black uppercase tracking-normal text-andys-black">
                                Pet Friendly
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-2 text-sm font-medium text-neutral-600">{hotel.address}</p>
                          <p className="mt-1 text-sm font-bold text-neutral-600">{hotel.phone}</p>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                            <span className="rounded bg-[#f4f7f0] px-2 py-2 font-bold">{hotel.roomType}</span>
                            <span className="rounded bg-[#f4f7f0] px-2 py-2 font-bold">{hotel.distanceMiles} mi</span>
                            <span className="rounded bg-[#f4f7f0] px-2 py-2 font-bold">{hotel.availability}</span>
                            <span className="rounded bg-[#f4f7f0] px-2 py-2 font-black">{formatCurrency(hotel.nightlyRate)}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setDraft((current) => ({ ...current, selectedHotelId: hotel.id }))}
                            className={`mt-4 inline-flex min-h-11 w-full items-center justify-center rounded px-4 py-2 text-sm font-black uppercase tracking-normal ${
                              draft.selectedHotelId === hotel.id
                                ? "bg-andys-green text-white"
                                : "bg-andys-black text-white hover:bg-andys-charcoal"
                            }`}
                          >
                            {draft.selectedHotelId === hotel.id ? "Selected" : `Select ${hotel.name}`}
                          </button>
                        </article>
                      ))}
                </div>
              </section>
            ) : null}

            <section className="mt-6">
              <h2 className="text-xl font-black">Rideshare</h2>
              <p className="mt-1 text-sm font-medium text-neutral-600">
                Destination: {draft.waitOption === "hotel" ? selectedHotel?.name || "selected hotel" : draft.destinationAddress}
              </p>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {ridesLoading || !rideQuotes
                  ? Array.from({ length: 2 }).map((_, index) => <SkeletonCard key={index} />)
                  : (Object.entries(rideQuotes) as [RideProviderId, RideQuote][]).map(([providerId, quote]) => (
                      <article key={providerId} className="rounded border border-neutral-200 bg-white p-4 shadow-sm">
                        <h3 className="text-2xl font-black">{quote.provider}</h3>
                        <p className="text-sm font-bold text-neutral-600">{quote.serviceLevel}</p>
                        <div className="mt-4 flex items-end justify-between gap-3">
                          <div>
                            <p className="text-3xl font-black">{formatCurrency(quote.price)}</p>
                            <p className="text-sm font-bold text-andys-green">ETA {quote.etaMinutes} min</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setDraft((current) => ({ ...current, selectedRideProvider: providerId }))}
                            className={`rounded px-4 py-2 text-sm font-black uppercase tracking-normal ${
                              draft.selectedRideProvider === providerId
                                ? "bg-andys-green text-white"
                                : "bg-andys-black text-white hover:bg-andys-charcoal"
                            }`}
                          >
                            {draft.selectedRideProvider === providerId ? "Selected" : `Choose ${quote.provider}`}
                          </button>
                        </div>
                      </article>
                    ))}
              </div>
            </section>

            <section className="mt-6">
              <h2 className="text-xl font-black">Rental car</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {rentalLoading
                  ? Array.from({ length: 2 }).map((_, index) => <SkeletonCard key={index} />)
                  : rentalOptions.map((rental) => (
                      <article key={rental.id} className="rounded border border-neutral-200 bg-white p-4 shadow-sm">
                        <p className="text-xs font-black uppercase tracking-normal text-andys-green">Enterprise</p>
                        <h3 className="mt-1 text-xl font-black">{getRentalDeliveryCopy(draft.waitOption)}</h3>
                        <p className="mt-2 text-sm font-medium text-neutral-600">{rental.vehicleClass}</p>
                        <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
                          <div className="rounded bg-[#f4f7f0] p-2">
                            <dt className="font-black uppercase tracking-normal text-neutral-500">Daily</dt>
                            <dd className="font-black">{formatCurrency(rental.dailyRate)}</dd>
                          </div>
                          <div className="rounded bg-[#f4f7f0] p-2">
                            <dt className="font-black uppercase tracking-normal text-neutral-500">Delivery</dt>
                            <dd className="font-black">{formatCurrency(rental.deliveryFee)}</dd>
                          </div>
                          <div className="rounded bg-[#f4f7f0] p-2">
                            <dt className="font-black uppercase tracking-normal text-neutral-500">ETA</dt>
                            <dd className="font-black">{rental.estimatedDeliveryHours} hr</dd>
                          </div>
                        </dl>
                        <button
                          type="button"
                          onClick={() => setDraft((current) => ({ ...current, selectedRentalId: rental.id }))}
                          className={`mt-4 inline-flex min-h-11 w-full items-center justify-center rounded px-4 py-2 text-sm font-black uppercase tracking-normal ${
                            draft.selectedRentalId === rental.id
                              ? "bg-andys-green text-white"
                              : "bg-andys-black text-white hover:bg-andys-charcoal"
                          }`}
                        >
                          {draft.selectedRentalId === rental.id ? "Selected" : "Add Enterprise rental"}
                        </button>
                      </article>
                    ))}
              </div>
            </section>
            <WizardActions
              onBack={back}
              nextLabel="Continue to Checkout"
              onNext={() => setStep(7)}
              nextDisabled={draft.waitOption === "hotel" && !draft.selectedHotelId}
            />
          </WizardShell>
        ) : null}

        {step === 7 ? (
          <WizardShell eyebrow="Step 8" title="Checkout" description="Guest checkout is prefilled for demo speed. No payment is processed.">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Name" value={draft.checkout.name} onChange={(event) => updateCheckout("name", event.target.value)} />
                <FormField label="Phone" value={draft.checkout.phone} onChange={(event) => updateCheckout("phone", event.target.value)} />
                <FormField label="Email" type="email" value={draft.checkout.email} onChange={(event) => updateCheckout("email", event.target.value)} />
                <FormField label="Company" value={draft.checkout.company} onChange={(event) => updateCheckout("company", event.target.value)} />
                <FormField label="Cardholder Name" value={draft.checkout.cardholderName} onChange={(event) => updateCheckout("cardholderName", event.target.value)} />
                <FormField label="Card Number" value={draft.checkout.cardNumber} onChange={(event) => updateCheckout("cardNumber", event.target.value)} />
                <FormField label="Expiry" value={draft.checkout.expiry} onChange={(event) => updateCheckout("expiry", event.target.value)} />
                <FormField label="CVV" value={draft.checkout.cvv} onChange={(event) => updateCheckout("cvv", event.target.value)} />
                <FormField label="ZIP" value={draft.checkout.zip} onChange={(event) => updateCheckout("zip", event.target.value)} />
              </div>
              <PricingPanel pricing={pricing} />
            </div>
            <WizardActions onBack={back} nextLabel="Continue to Andy's+" onNext={() => setStep(8)} />
          </WizardShell>
        ) : null}

        {step === 8 ? (
          <WizardShell
            eyebrow="Step 9"
            title="Andy's+ membership"
            description={demoData.membershipOffer.offerText}
          >
            <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
              <div className="rounded border border-andys-green/30 bg-white p-5 shadow-sm">
                <p className="text-sm font-black uppercase tracking-normal text-andys-green">
                  {demoData.membershipOffer.name}
                </p>
                <h2 className="mt-1 text-2xl font-black">{demoData.membershipOffer.subtitle}</h2>
                <p className="mt-3 text-sm font-medium leading-6 text-neutral-600">
                  Keep the emergency moving now, then decide whether membership should cover this driver, owner
                  operator, or company.
                </p>
                <div className="mt-5 grid gap-3">
                  <button
                    type="button"
                    onClick={() => setDraft((current) => ({ ...current, membershipAction: "join" }))}
                    className={`rounded px-4 py-3 text-left font-black ${
                      draft.membershipAction === "join"
                        ? "bg-andys-green text-white"
                        : "bg-[#f4f7f0] text-andys-black hover:bg-andys-green/15"
                    }`}
                  >
                    Join now and save
                  </button>
                  <button
                    type="button"
                    onClick={handleSendMembershipLink}
                    className={`rounded px-4 py-3 text-left font-black ${
                      draft.membershipAction === "send_link"
                        ? "bg-andys-calm text-white"
                        : "bg-[#f4f7f0] text-andys-black hover:bg-andys-calm/12"
                    }`}
                  >
                    Send me a signup link when I get to my hotel
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((current) => ({ ...current, membershipAction: "decline" }))}
                    className={`rounded px-4 py-3 text-left font-black ${
                      draft.membershipAction === "decline"
                        ? "bg-andys-black text-white"
                        : "bg-[#f4f7f0] text-andys-black hover:bg-neutral-200"
                    }`}
                  >
                    No thanks, keep checkout moving
                  </button>
                </div>
                {draft.membershipAction === "join" ? (
                  <div className="mt-5 rounded border border-neutral-200 bg-[#fbfcfa] p-4">
                    <p className="text-sm font-black uppercase tracking-normal text-neutral-500">Signup type</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {[
                        ["owner_operator", "Owner Operator"],
                        ["company", "Company"]
                      ].map(([value, label]) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setDraft((current) => ({
                              ...current,
                              membershipSignupType: value as "owner_operator" | "company"
                            }))
                          }
                          className={`rounded px-4 py-3 text-sm font-black uppercase tracking-normal ${
                            draft.membershipSignupType === value
                              ? "bg-andys-green text-white"
                              : "bg-white text-andys-black ring-1 ring-neutral-200"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <PricingPanel pricing={pricing} />
            </div>
            <WizardActions
              onBack={back}
              nextLabel={checkoutLoading ? "Processing..." : "Pay Demo Total"}
              onNext={handleCheckout}
              nextDisabled={checkoutLoading}
              nextIcon={checkoutLoading ? Loader2 : CreditCard}
            />
          </WizardShell>
        ) : null}

        {step === 9 ? (
          <WizardShell
            eyebrow="Step 10"
            title="Andy's has your truck location."
            description="Your ride, hotel, and rental options are reserved."
          >
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <section className="rounded border border-neutral-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-black uppercase tracking-normal text-neutral-500">Confirmation number</p>
                <h2 className="mt-1 text-4xl font-black">{draft.confirmationId}</h2>
                <dl className="mt-6 grid gap-3 text-sm">
                  <SummaryRow label="Driver" value={`${draft.checkout.name} / ${draft.checkout.phone}`} />
                  <SummaryRow label="Truck" value={`${draft.vehicle.year} ${draft.vehicle.make} ${draft.vehicle.model}, ${draft.vehicle.plate}`} />
                  <SummaryRow label="Location" value={draft.location?.address ?? demoData.locations.seedCurrentLocation.address} />
                  <SummaryRow label="Destination" value={draft.waitOption === "hotel" ? selectedHotel?.name ?? "Nearby hotel" : draft.destinationAddress} />
                  <SummaryRow label="Total paid" value={formatCurrency(pricing.total)} />
                </dl>
                <div className="mt-6 rounded border border-andys-calm/20 bg-andys-calm/8 p-4">
                  <p className="flex items-center gap-2 text-sm font-black uppercase tracking-normal text-andys-calm">
                    <Mail aria-hidden="true" className="h-5 w-5" />
                    SMS confirmation preview
                  </p>
                  <p className="mt-2 text-sm font-bold text-neutral-700">
                    We texted your driver the ride link and hotel confirmation.
                  </p>
                </div>
              </section>
              <aside className="rounded border border-andys-green/30 bg-white p-5 shadow-sm">
                <p className="text-sm font-black uppercase tracking-normal text-andys-green">Andy's+ reminder</p>
                <h2 className="mt-1 text-2xl font-black">{demoData.membershipOffer.offerText}</h2>
                <p className="mt-3 text-sm font-medium leading-6 text-neutral-600">
                  Membership signup can continue after the driver arrives safely.
                </p>
              </aside>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/rescue/${draft.confirmationId}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-andys-black px-5 py-3 text-sm font-black uppercase tracking-normal text-white hover:bg-andys-charcoal"
              >
                <Navigation aria-hidden="true" className="h-5 w-5" />
                Track My Rescue
              </Link>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex min-h-12 items-center justify-center rounded border border-neutral-300 px-5 py-3 text-sm font-black uppercase tracking-normal text-neutral-700 hover:bg-neutral-50"
              >
                Start Over
              </button>
            </div>
          </WizardShell>
        ) : null}
      </main>
    </div>
  );
}

interface WizardShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

function WizardShell({ eyebrow, title, description, children }: WizardShellProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
      <div className="mb-5">
        <p className="text-sm font-black uppercase tracking-normal text-andys-green">{eyebrow}</p>
        <h1 className="mt-1 text-3xl font-black tracking-normal sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-neutral-600 sm:text-base">{description}</p>
      </div>
      {children}
    </section>
  );
}

interface WizardActionsProps {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  hideNext?: boolean;
  nextIcon?: typeof Navigation;
}

function WizardActions({ onBack, onNext, nextLabel = "Continue", nextDisabled, hideNext, nextIcon: NextIcon }: WizardActionsProps) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-3 border-t border-neutral-200 pt-5 sm:flex-row sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        disabled={!onBack}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-neutral-300 px-5 py-3 text-sm font-black uppercase tracking-normal text-neutral-700 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        Back
      </button>
      {hideNext ? null : (
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-andys-black px-5 py-3 text-sm font-black uppercase tracking-normal text-white hover:bg-andys-charcoal disabled:cursor-not-allowed disabled:bg-neutral-300"
        >
          {NextIcon ? <NextIcon aria-hidden="true" className={`h-5 w-5 ${NextIcon === Loader2 ? "animate-spin" : ""}`} /> : null}
          {nextLabel}
        </button>
      )}
    </div>
  );
}

interface ChoiceButtonProps {
  selected: boolean;
  onClick: () => void;
  icon: typeof CheckCircle2;
  title: string;
  description?: string;
}

function ChoiceButton({ selected, onClick, icon: Icon, title, description }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-24 items-start gap-3 rounded border p-4 text-left transition ${
        selected
          ? "border-andys-green bg-andys-green/10 ring-4 ring-andys-green/15"
          : "border-neutral-200 bg-white hover:border-andys-green/60"
      }`}
    >
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded ${
          selected ? "bg-andys-green text-white" : "bg-[#f4f7f0] text-andys-green"
        }`}
      >
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-base font-black">{title}</span>
        {description ? <span className="mt-1 block text-sm font-medium leading-5 text-neutral-600">{description}</span> : null}
      </span>
    </button>
  );
}

function LocationCard({ location }: { location?: LocationSeed }) {
  return (
    <aside className="rounded border border-neutral-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-black uppercase tracking-normal text-neutral-500">Location summary</p>
      {location ? (
        <div className="mt-3">
          <h2 className="text-xl font-black">{location.label}</h2>
          <p className="mt-1 text-sm font-medium leading-6 text-neutral-600">{location.address}</p>
          <div className="map-grid relative mt-4 h-36 overflow-hidden rounded border border-andys-calm/20 bg-[#e9f2f4]">
            <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-andys-emergency text-white shadow-emergency">
              <MapPin aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-3 rounded bg-[#f4f7f0] p-4 text-sm font-medium leading-6 text-neutral-600">
          Choose current location, manual address, or map pin to unlock the next step.
        </div>
      )}
    </aside>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="skeleton h-5 w-2/3 rounded" />
      <div className="skeleton mt-3 h-4 w-full rounded" />
      <div className="skeleton mt-2 h-4 w-4/5 rounded" />
      <div className="skeleton mt-5 h-11 w-full rounded" />
    </div>
  );
}

function PricingPanel({ pricing }: { pricing: ReturnType<typeof calculatePricing> }) {
  return (
    <aside className="rounded border border-neutral-200 bg-white p-5 shadow-sm">
      <p className="flex items-center gap-2 text-sm font-black uppercase tracking-normal text-neutral-500">
        <CreditCard aria-hidden="true" className="h-5 w-5 text-andys-green" />
        Pricing summary
      </p>
      <dl className="mt-4 space-y-3">
        {pricing.lineItems.map((item) => (
          <div key={item.label} className="flex justify-between gap-4 text-sm">
            <dt className="font-bold text-neutral-600">
              {item.label}
              {item.required ? <span className="ml-1 text-andys-green">(required)</span> : null}
            </dt>
            <dd className="font-black">{formatCurrency(item.amount)}</dd>
          </div>
        ))}
        <div className="border-t border-neutral-200 pt-3">
          <div className="flex justify-between gap-4 text-sm">
            <dt className="font-bold text-neutral-600">Taxes / fees</dt>
            <dd className="font-black">{formatCurrency(pricing.taxesAndFees)}</dd>
          </div>
          {pricing.discount > 0 ? (
            <div className="mt-3 flex justify-between gap-4 text-sm text-andys-green">
              <dt className="font-black">Andy's+ savings</dt>
              <dd className="font-black">-{formatCurrency(pricing.discount)}</dd>
            </div>
          ) : null}
        </div>
        <div className="flex justify-between gap-4 border-t border-neutral-200 pt-3 text-xl">
          <dt className="font-black">Total</dt>
          <dd className="font-black">{formatCurrency(pricing.total)}</dd>
        </div>
      </dl>
    </aside>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded bg-[#f4f7f0] p-3">
      <dt className="font-black uppercase tracking-normal text-neutral-500">{label}</dt>
      <dd className="mt-1 font-bold text-andys-black">{value}</dd>
    </div>
  );
}

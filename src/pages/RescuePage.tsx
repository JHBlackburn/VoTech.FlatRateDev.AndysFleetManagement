import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Building2,
  Car,
  ChevronDown,
  Clock,
  ExternalLink,
  Hotel as HotelIcon,
  MapPin,
  Phone,
  Truck,
  Wrench
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import demoData from "../data/demoData.json";
import { formatCurrency, formatTimestamp } from "../lib/format";
import { buildTrackerBranches, getSharedTrackerStages } from "../lib/tracker";
import type { Hotel, RentalOption, RideProviderId, RideQuote } from "../types";

const branchIcons = {
  truckRepair: Wrench,
  ride: Car,
  hotel: HotelIcon,
  rental: Truck
};

export default function RescuePage() {
  const { rescueId = demoData.incidentTemplate.rescueId } = useParams();
  const [openBranches, setOpenBranches] = useState<Record<string, boolean>>({
    truckRepair: true,
    ride: true,
    hotel: true,
    rental: false
  });

  const hotel = demoData.hotels.find((item) => item.id === demoData.incidentTemplate.selectedHotelId) as Hotel;
  const rental = demoData.rentalOptions.find((item) => item.id === demoData.incidentTemplate.selectedRentalId) as RentalOption;
  const rideProvider = demoData.incidentTemplate.selectedRideProvider.toLowerCase() as RideProviderId;
  const rideQuote = demoData.rideshareQuotes.hotel[rideProvider] as RideQuote;

  const branches = useMemo(
    () => buildTrackerBranches(demoData.incidentTemplate.selectedRideProvider, rental.provider),
    [rental.provider]
  );
  const sharedStages = getSharedTrackerStages();

  return (
    <div className="min-h-screen bg-[#f8faf7] text-andys-black">
      <PageHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-normal text-andys-green">Rescue tracker</p>
            <h1 className="mt-2 text-3xl font-black tracking-normal sm:text-5xl">Rescue {rescueId}</h1>
            <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-neutral-600">
              Andy's has your truck location. Your ride, hotel, and rental options are reserved.
            </p>
          </div>
          <Link
            to="/im-stuck"
            className="inline-flex min-h-11 items-center justify-center rounded border border-andys-black px-4 py-2 text-sm font-black uppercase tracking-normal text-andys-black hover:bg-andys-black hover:text-white"
          >
            Start another rescue
          </Link>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 place-items-center rounded bg-andys-calm text-white">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl font-black">Southside / JTB incident location</h2>
                <p className="mt-1 text-sm font-medium text-neutral-600">{demoData.locations.seedCurrentLocation.address}</p>
                <p className="mt-2 text-sm font-bold text-andys-green">
                  Andy's ETA: {demoData.incidentTemplate.etaMinutes} minutes
                </p>
              </div>
            </div>
            <div className="map-grid relative mt-5 h-52 overflow-hidden rounded border border-andys-calm/20 bg-[#e9f2f4]">
              <div className="absolute left-[52%] top-[44%] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-andys-emergency text-white shadow-emergency">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </div>
              <div className="absolute bottom-4 left-4 rounded bg-white px-3 py-2 text-xs font-black uppercase tracking-normal text-andys-black shadow-sm">
                JTB corridor
              </div>
            </div>
          </div>

          <aside className="rounded border border-neutral-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">Reserved support</h2>
            <dl className="mt-4 grid gap-3 text-sm">
              <div className="rounded bg-[#f4f7f0] p-3">
                <dt className="font-black uppercase tracking-normal text-neutral-500">Hotel</dt>
                <dd className="mt-1 font-bold">{hotel.name}</dd>
                <dd className="mt-1 flex items-center gap-2 text-neutral-600">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {hotel.phone}
                </dd>
              </div>
              <div className="rounded bg-[#f4f7f0] p-3">
                <dt className="font-black uppercase tracking-normal text-neutral-500">Ride</dt>
                <dd className="mt-1 font-bold">
                  {rideQuote.provider} arriving in {rideQuote.etaMinutes} minutes
                </dd>
                <dd className="mt-1">
                  <a href="#" className="inline-flex items-center gap-1 font-black text-andys-calm">
                    Track ride link <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  </a>
                </dd>
              </div>
              <div className="rounded bg-[#f4f7f0] p-3">
                <dt className="font-black uppercase tracking-normal text-neutral-500">Rental</dt>
                <dd className="mt-1 font-bold">
                  {rental.provider} {rental.vehicleClass}, {formatCurrency(rental.dailyRate)}/day
                </dd>
                <dd className="mt-1 text-neutral-600">Delivery ETA: about {rental.estimatedDeliveryHours} hours</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section className="mt-6 rounded border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black">Shared sequence</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {sharedStages.map((stage) => (
              <li key={stage.code} className="rounded border border-andys-green/25 bg-andys-green/8 p-4">
                <div className="flex items-center gap-2 text-andys-green">
                  <Clock aria-hidden="true" className="h-5 w-5" />
                  <span className="text-xs font-black uppercase tracking-normal">{formatTimestamp(stage.timestamp)}</span>
                </div>
                <p className="mt-2 text-base font-black">{stage.label}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          {branches.map((branch) => {
            const Icon = branchIcons[branch.id as keyof typeof branchIcons] ?? Building2;
            const isOpen = openBranches[branch.id];

            return (
              <article key={branch.id} className="overflow-hidden rounded border border-neutral-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenBranches((current) => ({ ...current, [branch.id]: !current[branch.id] }))}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded bg-andys-black text-white">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-lg font-black">{branch.title}</span>
                      <span className="block text-sm font-bold text-andys-green">{branch.summary}</span>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <ol className="border-t border-neutral-200 px-5 py-4">
                      {branch.milestones.map((milestone) => (
                        <li key={milestone.code} className="grid grid-cols-[1rem_1fr] gap-3 pb-4 last:pb-0">
                          <span
                            className={`mt-1 h-3 w-3 rounded-full ${
                              milestone.status === "complete"
                                ? "bg-andys-green"
                                : milestone.status === "current"
                                  ? "bg-andys-yellow"
                                  : "bg-neutral-300"
                            }`}
                          />
                          <span>
                            <span className="block text-sm font-black">{milestone.label}</span>
                            <span className="block text-xs font-bold uppercase tracking-normal text-neutral-500">
                              {formatTimestamp(milestone.timestamp)}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

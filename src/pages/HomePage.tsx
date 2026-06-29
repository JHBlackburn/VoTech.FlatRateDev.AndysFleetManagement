import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Star,
  Truck,
  Wrench
} from "lucide-react";
import demoData from "../data/demoData.json";
import { assetConfig } from "../config/assets";
import EmergencyButton from "../components/EmergencyButton";
import MobileEmergencyBar from "../components/MobileEmergencyBar";
import PageHeader from "../components/PageHeader";

const services = [
  {
    icon: Truck,
    title: "Mobile Fleet Maintenance",
    copy: "On-site service for vans, box trucks, work trucks, trailers, and mixed fleets."
  },
  {
    icon: CalendarCheck,
    title: "Preventive Maintenance",
    copy: "Scheduled PM routines, inspections, and reminders that help keep vehicles available."
  },
  {
    icon: Wrench,
    title: "Repair Coordination",
    copy: "Shop and field support for breakdowns, diagnostics, tires, batteries, brakes, and fluids."
  }
];

const reviews = [
  "Fast communication and practical fleet help when our route schedule is tight.",
  "The mobile service option saves us hours of vehicle downtime every month.",
  "Dispatch is easy to reach, and the team understands working fleet urgency."
];

const faqs = [
  {
    question: "Do you support fleet accounts?",
    answer: "Yes. The demo includes guest rescue, fleet manager login, and Andy's+ membership paths."
  },
  {
    question: "Is the emergency concierge real?",
    answer: "This concept demo uses synthetic bookings, payments, and provider quotes only."
  },
  {
    question: "Where is the demo centered?",
    answer: "The rescue flow is seeded around Southside and JTB in Jacksonville."
  }
];

export default function HomePage() {
  const [heroFailed, setHeroFailed] = useState(false);
  const showHeroImage = assetConfig.homeHeroImage && !heroFailed;

  return (
    <div className="min-h-screen bg-[#f8faf7] pb-24 text-andys-black sm:pb-0">
      <PageHeader />
      <main>
        <section className="relative min-h-[calc(100svh-5.5rem)] overflow-hidden bg-andys-black text-white">
          <div className="absolute inset-0">
            {showHeroImage ? (
              <img
                src={assetConfig.homeHeroImage}
                alt="Fleet service van ready for roadside support"
                className="h-full w-full object-cover"
                onError={() => setHeroFailed(true)}
              />
            ) : (
              <div className="hero-placeholder h-full w-full">
                <div className="absolute bottom-16 right-8 hidden h-48 w-[28rem] max-w-[42vw] rounded border border-white/20 bg-white/10 lg:block">
                  <div className="absolute left-8 top-12 h-20 w-64 rounded border-4 border-white/60" />
                  <div className="absolute bottom-8 left-12 h-12 w-12 rounded-full border-8 border-andys-yellow" />
                  <div className="absolute bottom-8 right-20 h-12 w-12 rounded-full border-8 border-andys-yellow" />
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-andys-black via-andys-black/76 to-andys-black/26" />
          </div>
          <div className="relative mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex rounded bg-andys-yellow px-3 py-2 text-xs font-black uppercase tracking-normal text-andys-black">
                Jacksonville fleet maintenance
              </p>
              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-normal sm:text-6xl lg:text-7xl">
                Keeping your fleet rolling with service that comes to you.
              </h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-white/86">
                {demoData.branding.positioning} Mobile repairs, planned maintenance, and now a faster rescue path
                when a driver is stuck.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <EmergencyButton data-testid="hero-stuck-cta" className="w-full sm:w-auto" />
                <a
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center rounded border border-white/40 bg-white/10 px-5 py-3 text-sm font-black uppercase tracking-normal text-white hover:bg-white/18"
                >
                  View Services
                </a>
              </div>
              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {["Mobile service", "Emergency concierge", "Andy's+ ready"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded bg-white/10 px-3 py-3 text-sm font-bold ring-1 ring-white/15">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-andys-lime" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-normal text-andys-green">Services</p>
              <h2 className="mt-2 text-3xl font-black tracking-normal sm:text-4xl">Fleet support built for uptime.</h2>
              <p className="mt-3 text-base font-medium leading-7 text-neutral-600">
                The demo keeps Andy's public-site feel while adding a prominent emergency path for stranded fleet
                drivers.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="rounded border border-neutral-200 bg-[#fbfcfa] p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded bg-andys-green text-white">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-xl font-black tracking-normal">{service.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-neutral-600">{service.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="why" className="bg-andys-cream py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-andys-green">Why Andy's</p>
              <h2 className="mt-2 text-3xl font-black tracking-normal sm:text-4xl">Low friction when the day gets expensive.</h2>
              <p className="mt-4 text-base font-medium leading-7 text-neutral-700">
                Drivers do not need a long portal before relief is visible. The rescue flow shows progress first, then
                gathers only the details needed to coordinate the truck, ride, hotel, and rental.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["90 minute ETA", Clock],
                ["Driver safety first", ShieldCheck],
                ["Location-aware options", MapPin],
                ["Text-ready confirmations", MessageSquareText]
              ].map(([label, Icon]) => (
                <div key={label as string} className="rounded border border-black/10 bg-white p-5 shadow-sm">
                  <Icon aria-hidden="true" className="h-7 w-7 text-andys-green" />
                  <p className="mt-4 text-lg font-black">{label as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-andys-green">Reviews</p>
                <h2 className="mt-2 text-3xl font-black tracking-normal sm:text-4xl">Credible help for working fleets.</h2>
              </div>
              <div className="flex gap-1 text-andys-yellow" aria-label="Five star rating">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} aria-hidden="true" className="h-5 w-5 fill-current" />
                ))}
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {reviews.map((review) => (
                <blockquote key={review} className="rounded border border-neutral-200 bg-[#fbfcfa] p-5 text-base font-bold leading-7 text-neutral-700">
                  "{review}"
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-andys-black py-14 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-normal text-andys-lime">Andy's+</p>
                <h2 className="mt-2 text-3xl font-black tracking-normal sm:text-4xl">Comprehensive fleet concierge membership.</h2>
                <p className="mt-4 text-base font-medium leading-7 text-white/78">
                  The emergency funnel introduces Andy's+ without slowing the driver down. Membership can wait until
                  the driver is safe.
                </p>
              </div>
              <div className="rounded border border-white/15 bg-white/8 p-5">
                {faqs.map((faq) => (
                  <details key={faq.question} className="border-b border-white/12 py-4 last:border-b-0">
                    <summary className="cursor-pointer text-base font-black">{faq.question}</summary>
                    <p className="mt-3 text-sm font-medium leading-6 text-white/74">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-andys-yellow py-12 text-andys-black">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-normal">Stuck right now?</p>
              <h2 className="mt-1 text-3xl font-black tracking-normal">Start the rescue flow in under 10 seconds.</h2>
            </div>
            <EmergencyButton className="bg-andys-emergency" />
          </div>
        </section>
      </main>
      <MobileEmergencyBar />
    </div>
  );
}

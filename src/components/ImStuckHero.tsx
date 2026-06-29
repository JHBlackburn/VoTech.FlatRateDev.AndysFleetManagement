import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { assetConfig } from "../config/assets";

interface ImStuckHeroProps {
  imageSrc?: string;
  title: string;
  subtitle: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  loading?: boolean;
}

export function getHeroFallbackVisible(imageSrc?: string, failed = false): boolean {
  return !imageSrc || failed;
}

export default function ImStuckHero({
  imageSrc,
  title,
  subtitle,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  loading = false
}: ImStuckHeroProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showFallback = getHeroFallbackVisible(imageSrc, imageFailed);

  return (
    <section className="relative overflow-hidden bg-andys-black text-white shadow-panel">
      <div className="absolute inset-0">
        {showFallback ? (
          <div
            role="img"
            aria-label={assetConfig.fallbackHeroLabel}
            className="hero-placeholder h-full w-full opacity-95"
          />
        ) : (
          <img
            src={imageSrc}
            alt="White fleet van disabled on the roadside with the hood open"
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-andys-black via-andys-black/42 to-transparent" />
      </div>
      <div className="relative mx-auto flex min-h-[25rem] max-w-6xl flex-col justify-end px-4 py-6 sm:min-h-[30rem] sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded bg-white/12 px-3 py-2 text-xs font-black uppercase tracking-normal text-andys-lime ring-1 ring-white/20">
            <MapPin aria-hidden="true" className="h-4 w-4" />
            Emergency concierge
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-normal sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base font-medium leading-7 text-white/86 sm:text-lg">{subtitle}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onPrimaryAction}
              disabled={loading}
              className="emergency-glow inline-flex min-h-12 items-center justify-center gap-2 rounded bg-andys-emergency px-5 py-3 text-sm font-black uppercase tracking-normal text-white transition hover:bg-[#c9371d] disabled:cursor-wait disabled:opacity-80"
            >
              <Navigation aria-hidden="true" className="h-5 w-5" />
              {loading ? "Locating..." : primaryActionLabel}
            </button>
            {secondaryActionLabel && onSecondaryAction ? (
              <button
                type="button"
                onClick={onSecondaryAction}
                className="inline-flex min-h-12 items-center justify-center rounded border border-white/40 bg-white/10 px-5 py-3 text-sm font-black uppercase tracking-normal text-white transition hover:bg-white/18"
              >
                {secondaryActionLabel}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

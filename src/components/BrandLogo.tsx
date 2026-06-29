import { Link } from "react-router-dom";
import demoData from "../data/demoData.json";

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Andy's Automotive Fleet Services home">
      <span className="grid h-12 w-12 place-items-center rounded bg-andys-black text-xl font-black text-white shadow-sm">
        A
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-black uppercase leading-none tracking-normal text-andys-black sm:text-base">
          Andy's
        </span>
        <span className="block text-xs font-bold uppercase leading-tight text-andys-green">
          Automotive Fleet Services
        </span>
        {!compact && (
          <span className="mt-1 hidden max-w-[17rem] text-xs font-medium leading-snug text-neutral-600 sm:block">
            {demoData.branding.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}

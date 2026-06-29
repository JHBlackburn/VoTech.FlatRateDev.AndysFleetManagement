import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import EmergencyButton from "./EmergencyButton";

export default function PageHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />
        <nav className="hidden items-center gap-6 text-sm font-bold uppercase text-neutral-700 lg:flex">
          <a href="#services" className="hover:text-andys-green">
            Services
          </a>
          <a href="#why" className="hover:text-andys-green">
            Why Andy's
          </a>
          <a href="#reviews" className="hover:text-andys-green">
            Reviews
          </a>
          <a href="#contact" className="hover:text-andys-green">
            Contact
          </a>
        </nav>
        <div className="hidden items-center gap-4 xl:flex">
          <a className="flex items-center gap-2 text-sm font-bold text-neutral-700" href="tel:9045550101">
            <Phone aria-hidden="true" className="h-4 w-4 text-andys-green" />
            (904) 555-0101
          </a>
          <a className="flex items-center gap-2 text-sm font-bold text-neutral-700" href="mailto:dispatch@andysats.demo">
            <Mail aria-hidden="true" className="h-4 w-4 text-andys-green" />
            dispatch@andysats.demo
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden rounded border border-andys-black px-4 py-2 text-sm font-black uppercase text-andys-black hover:bg-andys-black hover:text-white sm:inline-flex"
          >
            Login
          </Link>
          <EmergencyButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}

import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

interface EmergencyButtonProps {
  className?: string;
  "data-testid"?: string;
}

export default function EmergencyButton({ className = "", "data-testid": testId }: EmergencyButtonProps) {
  return (
    <Link
      data-testid={testId}
      to="/im-stuck"
      className={`emergency-glow inline-flex items-center justify-center gap-2 rounded bg-andys-emergency px-5 py-3 text-sm font-black uppercase tracking-normal text-white transition hover:-translate-y-0.5 hover:bg-[#c9371d] focus:outline-none focus:ring-4 focus:ring-red-200 ${className}`}
    >
      <AlertTriangle aria-hidden="true" className="h-5 w-5" />
      I'm Stuck!
    </Link>
  );
}

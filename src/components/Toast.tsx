import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string;
}

export default function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed right-4 top-4 z-[60] flex max-w-sm items-start gap-3 rounded bg-andys-black px-4 py-3 text-sm font-bold text-white shadow-panel"
    >
      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-andys-lime" />
      <span>{message}</span>
    </div>
  );
}

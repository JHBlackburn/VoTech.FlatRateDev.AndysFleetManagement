import EmergencyButton from "./EmergencyButton";

export default function MobileEmergencyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-18px_40px_rgba(16,19,18,0.16)] backdrop-blur sm:hidden">
      <EmergencyButton className="w-full" data-testid="mobile-stuck-cta" />
    </div>
  );
}

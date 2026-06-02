import { Phone } from "lucide-react";

export default function FloatingCTA() {
  return (
    <a
      href="tel:8144040895"
      className="hidden lg:flex fixed bottom-6 right-6 z-40 bg-accent hover:bg-accent-hover text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group items-center justify-center border border-white/20"
      aria-label="Call HVAC Support"
    >
      <Phone className="h-6 w-6 animate-pulse group-hover:rotate-12 transition-transform duration-300" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 font-bold whitespace-nowrap transition-all duration-300 ease-out text-sm">
        Call (814) 404-0895
      </span>
    </a>
  );
}

import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-secondary/15 py-3 px-4 shadow-xl flex items-center gap-3 lg:hidden">
      <a
        href="tel:8144040895"
        className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white py-3 rounded-lg font-bold text-sm shadow-md transition-colors"
      >
        <Phone className="h-4.5 w-4.5 text-accent animate-pulse" />
        Call (814) 404-0895
      </a>
      <Link
        href="/contact?estimate=true"
        className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3 rounded-lg font-bold text-sm shadow-md transition-colors"
      >
        <Calendar className="h-4.5 w-4.5" />
        Free Estimate
      </Link>
    </div>
  );
}

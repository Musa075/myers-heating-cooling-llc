import { Star, MapPin, DollarSign, PenTool } from "lucide-react";

const trustItems = [
  {
    icon: Star,
    title: "5-Star Rated",
    desc: "Unmatched customer service reputation",
    color: "text-accent fill-accent",
  },
  {
    icon: MapPin,
    title: "Local HVAC Company",
    desc: "Based in Rebersburg & serving Centre County",
    color: "text-secondary",
  },
  {
    icon: DollarSign,
    title: "Honest Pricing",
    desc: "Fair, upfront quotes with no hidden fees",
    color: "text-accent",
  },
  {
    icon: PenTool,
    title: "Quality Workmanship",
    desc: "Licensed professionals getting it done right",
    color: "text-secondary",
  },
];

export default function TrustBar() {
  return (
    <div className="w-full bg-primary text-white border-y border-secondary/15 py-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
        {trustItems.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 border-r border-white/10 last:border-r-0 pr-4 last:pr-0"
            >
              <div className={`p-2 bg-primary-light/50 rounded-lg shrink-0`}>
                <IconComp className={`h-6 w-6 ${item.color}`} />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-sm md:text-base text-bg-main leading-tight">
                  {item.title}
                </span>
                <span className="text-xs text-bg-light/60 font-semibold leading-normal mt-0.5">
                  {item.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

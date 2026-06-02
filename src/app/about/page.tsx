import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Link from "next/link";
import { ShieldCheck, Heart, ShieldAlert, Award, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Myers Heating & Cooling LLC | Rebersburg PA",
  description: "Learn about Myers Heating & Cooling LLC. Locally owned and operated in Rebersburg, PA, delivering 5-star residential and commercial HVAC services since inception.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    title: "Honesty First",
    desc: "We diagnose systems accurately and offer clear repair options. We never sell you equipment you do not need.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable Response",
    desc: "We value your time. We show up when scheduled and maintain open communication throughout the job.",
    icon: Award,
  },
  {
    title: "Premium Workmanship",
    desc: "Our work is backed by certified training and a 100% satisfaction guarantee. We do it right the first time.",
    icon: Heart,
  },
];

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      <PageHero
        title="About Myers Heating & Cooling"
        subtitle="Learn about our values, our team, and our commitment to keeping Pennsylvania communities comfortable year-round."
        bgImage="/images/about_hero.png"
      />

      {/* Main Story Section */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Our Story & Vision
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-primary tracking-tight">
              Locally Owned, Customer-First HVAC Experts
            </h2>
            <div className="flex flex-col gap-4 text-base text-text-muted leading-relaxed font-semibold">
              <p>
                Founded and based at 112 Smullton Rd, Rebersburg, PA, Myers Heating & Cooling LLC was established to fill a critical need in Centre County: a dependable, honest home-services company that treats clients like neighbors.
              </p>
              <p>
                We serve homeowners, small businesses, and agricultural clients throughout Rebersburg, Millheim, Bellefonte, State College, and surrounding valleys. Rather than focusing on volume, we prioritize quality, ensuring every installation is optimized for efficiency and every repair is built to last.
              </p>
              <p>
                As a fully licensed Pennsylvania contractor, we invest in training, safety checks, and high-performance equipment. When you choose Myers, you get direct access to dedicated specialists who take proud ownership of their work.
              </p>
            </div>
          </div>

          {/* Left Visual Stats Panel */}
          <div className="lg:col-span-5 bg-bg-light border border-secondary/15 rounded-3xl p-8 card-shadow flex flex-col gap-6">
            <h3 className="font-heading font-extrabold text-xl text-primary border-b border-secondary/15 pb-3">
              Company Credentials
            </h3>
            <ul className="flex flex-col gap-4 text-sm font-semibold text-text-main">
              <li className="flex items-center gap-3">
                <div className="p-2 bg-secondary/15 text-primary rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <span>Licensed PA Contractor (HIC # Pending/Active)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-2 bg-secondary/15 text-primary rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <span>Fully Insured General Liability Protection</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-2 bg-secondary/15 text-primary rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <span>EPA Certified for Refrigerant Safety Handling</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-2 bg-secondary/15 text-primary rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <span>Certified Installer for Leading HVAC Brands</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-bg-light border-y border-secondary/10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col gap-4 max-w-2xl mx-auto">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Our Core Principles
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-primary tracking-tight">
              The Values That Drive Us Forward
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl border border-secondary/10 card-shadow flex flex-col items-center text-center gap-4"
                >
                  <div className="p-4 bg-secondary/15 text-primary rounded-2xl w-fit">
                    <IconComp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-primary">
                    {val.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed font-semibold">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="py-16 bg-primary text-white text-center px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white">
            Experience the Myers Difference Today
          </h3>
          <p className="text-sm md:text-base text-bg-light/80 font-medium leading-relaxed">
            Need diagnostics, routine tune-ups, or a free estimate on system replacement? Our friendly team is ready to serve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-sm mt-2">
            <a
              href="tel:8144040895"
              className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors"
            >
              <Phone className="h-4.5 w-4.5" />
              Call (814) 404-0895
            </a>
            <Link
              href="/contact"
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-bg-light text-primary py-3.5 rounded-xl font-bold text-sm transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

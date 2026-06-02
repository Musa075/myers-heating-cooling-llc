import Link from "next/link";
import { Star, ShieldAlert, Award, Calendar } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20 bg-bg-main px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Highlights Panel */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="bg-primary text-white p-8 rounded-3xl flex flex-col gap-3 justify-center items-center text-center shadow-lg">
            <span className="text-4xl md:text-5xl font-heading font-extrabold text-accent">5.0</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm font-bold tracking-wide">Average Rating on Google Reviews</span>
          </div>

          <div className="bg-bg-light p-6 rounded-3xl border border-secondary/15 flex flex-col justify-between shadow-sm">
            <div className="p-3 bg-secondary/15 rounded-xl text-primary w-fit">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div>
              <span className="block text-2xl font-heading font-extrabold text-primary">Licensed</span>
              <span className="text-xs text-text-muted font-bold mt-1 block">Full PA Contractor Credentials</span>
            </div>
          </div>

          <div className="bg-bg-light p-6 rounded-3xl border border-secondary/15 flex flex-col justify-between shadow-sm">
            <div className="p-3 bg-secondary/15 rounded-xl text-primary w-fit">
              <ShieldAlert className="h-6 w-6 text-primary" />
            </div>
            <div>
              <span className="block text-2xl font-heading font-extrabold text-primary">Insured</span>
              <span className="text-xs text-text-muted font-bold mt-1 block">Comprehensive Liability Protection</span>
            </div>
          </div>

          <div className="bg-secondary text-white p-8 rounded-3xl flex flex-col gap-2 justify-center items-center text-center shadow-md">
            <span className="text-3xl md:text-4xl font-heading font-extrabold">24/7</span>
            <span className="text-xs font-bold tracking-wider uppercase">Emergency Service Available</span>
          </div>
        </div>

        {/* Right Side Content Panel */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
            About Myers Heating & Cooling
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
            Your Local Heating & Cooling Experts Serving Centre County
          </h2>
          <div className="flex flex-col gap-4 text-base text-text-muted leading-relaxed font-semibold">
            <p>
              At Myers Heating & Cooling LLC, we are committed to providing Rebersburg, Pennsylvania, and surrounding communities with premium, reliable, and honest HVAC services. We specialize in residential and commercial heating and air conditioning diagnostics, repairs, custom replacement systems, and preventative maintenance plans.
            </p>
            <p>
              As a locally owned and operated business, we treat our customers like neighbors. We focus on providing personalized comfort solutions rather than pushing expensive, unnecessary equipment. When you choose Myers, you get direct access to dedicated specialists who stand by their workmanship.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center pt-2">
            <Link
              href="/about"
              className="bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-xl shadow-primary/10 transition-colors"
            >
              Learn More About Us
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 border border-secondary/25 hover:bg-secondary/10 text-primary px-6 py-3.5 rounded-xl font-bold transition-all"
            >
              <Calendar className="h-4.5 w-4.5" />
              Schedule Appointment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

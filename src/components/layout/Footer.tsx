import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-primary text-bg-light border-t border-secondary/15 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Company Profile Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex flex-col">
            <span className="font-heading font-extrabold text-2xl text-bg-main tracking-tight">
              MYERS
            </span>
            <span className="font-sans font-bold text-xs tracking-widest text-accent -mt-1">
              HEATING & COOLING
            </span>
          </Link>
          <p className="text-sm text-bg-light/80 leading-relaxed font-medium">
            Your trusted local HVAC professionals serving Rebersburg and communities throughout Centre County, PA. Delivering year-round indoor comfort, reliable servicing, and transparent honest pricing.
          </p>
          <div className="flex items-center gap-3 text-secondary-light font-bold text-sm">
            <ShieldCheck className="h-6 w-6 text-accent" />
            <span>Licensed & Insured Contractor</span>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-primary-light hover:bg-secondary text-bg-main rounded-full transition-colors"
              aria-label="Facebook"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-primary-light hover:bg-secondary text-bg-main rounded-full transition-colors"
              aria-label="Instagram"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.81.055.97.044 1.5.206 1.85.342.463.18.792.395 1.14.743.348.349.562.678.743 1.14.136.35.298.88.342 1.85.047 1.026.055 1.379.055 3.81s-.008 2.784-.055 3.81c-.044.97-.206 1.5-.342 1.85a3.36 3.36 0 01-.743 1.14 3.36 3.36 0 01-1.14.743c-.35.136-.88.298-1.85.342-1.026.047-1.379.055-3.81.055s-2.784-.008-3.81-.055c-.97-.044-1.5-.206-1.85-.342a3.36 3.36 0 01-1.14-.743 3.36 3.36 0 01-.743-1.14c-.136-.35-.298-.88-.342-1.85C2.008 15.026 2 14.671 2 12.315s.008-2.784.055-3.81c.044-.97.206-1.5.342-1.85.18-.463.395-.792.743-1.14.349-.348.678-.562 1.14-.743.35-.136.88-.298 1.85-.342 1.026-.047 1.379-.055 3.81-.055zm-.315 2c-2.43 0-2.784.008-3.81.055-.97.044-1.5.206-1.85.342-.463.18-.792.395-1.14.743-.348.349-.562.678-.743 1.14-.136.35-.298.88-.342 1.85-.047 1.026-.055 1.379-.055 3.81s.008 2.784.055 3.81c.044.97.206 1.5.342 1.85.18.463.395.792.743 1.14.349.348.678.562 1.14.743.35.136.88.298 1.85.342 1.026.047 1.379.055 3.81.055s2.784-.008 3.81-.055c.97-.044 1.5-.206 1.85-.342.463-.18.792-.395 1.14-.743.348-.349.562-.678.743-1.14.136-.35.298-.88.342-1.85.047-1.026.055-1.379.055-3.81s-.008-2.784-.055-3.81c-.044-.97-.206-.15-.342-1.85a3.36 3.36 0 00-.743-1.14 3.36 3.36 0 00-1.14-.743c-.35-.136-.88-.298-1.85-.342-1.026-.047-1.379-.055-3.81-.055zm0 5a3.315 3.315 0 100 6.63 3.315 3.315 0 000-6.63zm0 2a1.315 1.315 0 110 2.63 1.315 1.315 0 010-2.63zm4.629-3.766a.82.82 0 100 1.64.82.82 0 000-1.64z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

        {/* Services List Column */}
        <div>
          <h3 className="font-heading font-bold text-lg text-white border-b-2 border-secondary/20 pb-2 mb-4">
            Our HVAC Services
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm font-semibold text-bg-light/90">
            <li>
              <Link href="/services/ac-repair" className="hover:text-accent transition-colors">Air Conditioning Repair</Link>
            </li>
            <li>
              <Link href="/services/ac-installation" className="hover:text-accent transition-colors">AC Installation & Replacement</Link>
            </li>
            <li>
              <Link href="/services/heating-repair" className="hover:text-accent transition-colors">Heating & Furnace Repair</Link>
            </li>
            <li>
              <Link href="/services/furnace-installation" className="hover:text-accent transition-colors">Furnace Installation</Link>
            </li>
            <li>
              <Link href="/services/maintenance" className="hover:text-accent transition-colors">System Preventative Maintenance</Link>
            </li>
            <li>
              <Link href="/services/indoor-air-quality" className="hover:text-accent transition-colors">Indoor Air Quality Services</Link>
            </li>
            <li>
              <Link href="/services/emergency-service" className="hover:text-accent transition-colors">24/7 Emergency Repairs</Link>
            </li>
            <li>
              <Link href="/services/commercial-hvac" className="hover:text-accent transition-colors">Commercial Heating & Cooling</Link>
            </li>
          </ul>
        </div>

        {/* Service Areas Column */}
        <div>
          <h3 className="font-heading font-bold text-lg text-white border-b-2 border-secondary/20 pb-2 mb-4">
            Service Areas
          </h3>
          <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 text-sm font-semibold text-bg-light/90">
            <Link href="/service-areas/rebersburg" className="hover:text-accent transition-colors">Rebersburg, PA</Link>
            <Link href="/service-areas/millheim" className="hover:text-accent transition-colors">Millheim, PA</Link>
            <Link href="/service-areas/madisonburg" className="hover:text-accent transition-colors">Madisonburg, PA</Link>
            <Link href="/service-areas/aaronsburg" className="hover:text-accent transition-colors">Aaronsburg, PA</Link>
            <Link href="/service-areas/bellefonte" className="hover:text-accent transition-colors">Bellefonte, PA</Link>
            <Link href="/service-areas/state-college" className="hover:text-accent transition-colors">State College, PA</Link>
            <Link href="/service-areas/spring-mills" className="hover:text-accent transition-colors">Spring Mills, PA</Link>
            <Link href="/service-areas/centre-hall" className="hover:text-accent transition-colors">Centre Hall, PA</Link>
          </div>
          <div className="mt-5 p-3.5 bg-primary-light/50 border border-secondary/15 rounded-lg text-xs leading-relaxed font-semibold text-bg-light/80">
            Proudly serving homeowners & businesses throughout Centre County and nearby communities.
          </div>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="font-heading font-bold text-lg text-white border-b-2 border-secondary/20 pb-2 mb-4">
            Get In Touch
          </h3>
          <ul className="flex flex-col gap-3 text-sm font-semibold">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Myers+Heating+%26+Cooling+LLC+112+Smullton+Rd+Rebersburg+PA+16872"
                target="_blank"
                rel="noopener noreferrer"
                className="text-bg-light/90 hover:text-white transition-colors leading-relaxed"
              >
                112 Smullton Rd<br />
                Rebersburg, PA 16872
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-accent shrink-0" />
              <a href="tel:8144040895" className="text-white hover:text-accent transition-colors font-bold text-base">
                (814) 404-0895
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-accent shrink-0" />
              <a href="mailto:info@myersheatingcoolingpa.com" className="text-bg-light/90 hover:text-accent transition-colors">
                info@myersheatingcoolingpa.com
              </a>
            </li>
            <li className="flex items-start gap-3 pt-2">
              <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span className="text-bg-light/80 leading-relaxed text-xs">
                <span className="block text-white font-bold text-sm">Hours of Operation:</span>
                Mon - Fri: 8:00 AM - 5:00 PM<br />
                Sat - Sun: Emergency Services Only
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-secondary/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-bg-light/60">
        <div>
          &copy; {new Date().getFullYear()} Myers Heating & Cooling LLC. All rights reserved.
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/financing" className="hover:text-white transition-colors">Financing</Link>
          <span>&middot;</span>
          <Link href="/faq" className="hover:text-white transition-colors">FAQs</Link>
          <span>&middot;</span>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          <span>&middot;</span>
          <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
        <div className="flex items-center gap-1.5 text-bg-light/50">
          <span>Made with</span>
          <Heart className="h-3.5 w-3.5 text-accent fill-accent" />
          <span>locally in PA</span>
        </div>
      </div>
    </footer>
  );
}

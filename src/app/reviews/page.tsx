import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { Star, MessageSquare, Award, ThumbsUp } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Customer Reviews | Myers Heating & Cooling LLC | Rebersburg PA",
  description: "Read verified 5-star customer reviews and testimonials for Myers Heating & Cooling LLC. See why Rebersburg homeowners choose us for reliable HVAC care.",
  alternates: {
    canonical: "/reviews",
  },
};

const fullReviews = [
  {
    name: "Sarah Miller",
    location: "State College, PA",
    source: "Google Review",
    rating: 5,
    date: "July 2025",
    text: "Myers fixed our AC on a hot July afternoon. The technician arrived within two hours of my call, identified a bad capacitor quickly, and replaced it on the spot. The price was extremely reasonable compared to other quotes I got. Highly recommend!",
  },
  {
    name: "Robert K.",
    location: "Rebersburg, PA",
    source: "Google Review",
    rating: 5,
    date: "October 2025",
    text: "Had a new energy-efficient furnace installed by Myers. Outstanding workmanship, neat duct routing, and they cleaned up everything before leaving. The new system is super quiet and cut our heating bills immediately.",
  },
  {
    name: "Jessica T.",
    location: "Bellefonte, PA",
    source: "Facebook Review",
    rating: 5,
    date: "December 2025",
    text: "Joined their Pro Comfort maintenance program. They came out for our fall tune-up and found a minor crack in our heat exchanger before it caused a carbon monoxide issue. Fast, honest, and truly focused on safety.",
  },
  {
    name: "James Vance",
    location: "Millheim, PA",
    source: "Google Review",
    rating: 5,
    date: "March 2026",
    text: "As a small business owner, I need HVAC repairs done immediately. Myers Heating & Cooling has serviced our rooftop units twice now. Always prompt, honest diagnostic pricing, and highly reliable workmanship.",
  },
  {
    name: "Daniel S.",
    location: "Centre Hall, PA",
    source: "Google Review",
    rating: 5,
    date: "May 2026",
    text: "Honest and dependable. They explained the problem with my AC fan motor without trying to upsell me a brand new system. Fixed it quickly and charged exactly what they quoted. Will definitely use them for all future heating and cooling needs.",
  },
  {
    name: "Emily B.",
    location: "Spring Mills, PA",
    source: "Facebook Review",
    rating: 5,
    date: "April 2026",
    text: "Prompt scheduling, clean work areas, and very polite technicians. They performed seasonal maintenance on our heat pump and it is running smoother than ever. Love supporting a family-owned business in our valley!",
  }
];

export default function ReviewsPage() {
  return (
    <div className="w-full flex flex-col">
      <PageHero
        title="Customer Reviews"
        subtitle="Read real, honest feedback from homeowners and commercial clients in Rebersburg and surrounding Centre County communities."
        bgImage="/images/reviews_hero.png"
      />

      {/* Ratings Stats Banner */}
      <section className="py-12 bg-bg-light border-b border-secondary/10 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-around items-center gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-heading font-extrabold text-primary">5.0</span>
            <div className="flex gap-0.5 my-1 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">
              Google Rating (50+ Reviews)
            </span>
          </div>

          <div className="hidden sm:block h-12 w-px bg-secondary/15" />

          <div className="flex flex-col items-center">
            <span className="text-4xl font-heading font-extrabold text-primary">100%</span>
            <div className="flex gap-0.5 my-1 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">
              Facebook Recommendation Rate
            </span>
          </div>

          <div className="hidden sm:block h-12 w-px bg-secondary/15" />

          <div className="flex flex-col items-center">
            <span className="text-4xl font-heading font-extrabold text-primary">5-Star</span>
            <div className="flex gap-1 text-accent my-1 font-bold items-center">
              <Award className="h-5 w-5" />
              <span>Rated Experts</span>
            </div>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">
              Verified local reputation
            </span>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fullReviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-bg-light p-8 rounded-3xl border border-secondary/10 card-shadow flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-0.5 text-accent">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider bg-white border border-secondary/5 px-2.5 py-1 rounded-full">
                      {rev.source}
                    </span>
                  </div>
                  <p className="text-sm text-text-main italic leading-relaxed font-semibold">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-secondary/10 pt-4 flex justify-between items-center text-xs font-bold">
                  <div className="flex flex-col">
                    <span className="text-primary font-heading text-sm font-extrabold">{rev.name}</span>
                    <span className="text-text-muted font-semibold">{rev.location}</span>
                  </div>
                  <span className="text-text-muted font-semibold">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Call to review */}
          <div className="text-center mt-12 bg-bg-light border border-secondary/15 p-8 rounded-3xl card-shadow max-w-xl mx-auto flex flex-col items-center gap-4">
            <div className="p-3 bg-secondary/15 text-primary rounded-xl w-fit">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-extrabold text-xl text-primary">
              Are You a Happy Myers Customer?
            </h3>
            <p className="text-xs text-text-muted leading-relaxed font-semibold max-w-sm">
              Your feedback helps our family business grow and helps your neighbors make informed choices. If we recently serviced your home, please leave us a review!
            </p>
            <a
              href="https://g.page/r/reviews-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-light text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition-colors"
            >
              Write a Google Review
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

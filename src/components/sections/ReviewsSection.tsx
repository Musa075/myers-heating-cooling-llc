"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Miller",
    location: "State College, PA",
    source: "Google Review",
    rating: 5,
    text: "Myers fixed our AC on a hot July afternoon. The technician arrived within two hours of my call, identified a bad capacitor quickly, and replaced it on the spot. The price was extremely reasonable compared to other quotes I got. Highly recommend!",
  },
  {
    name: "Robert K.",
    location: "Rebersburg, PA",
    source: "Google Review",
    rating: 5,
    text: "Had a new energy-efficient furnace installed by Myers. Outstanding workmanship, neat duct routing, and they cleaned up everything before leaving. The new system is super quiet and cut our heating bills immediately.",
  },
  {
    name: "Jessica T.",
    location: "Bellefonte, PA",
    source: "Facebook Review",
    rating: 5,
    text: "Joined their Pro Comfort maintenance program. They came out for our fall tune-up and found a minor crack in our heat exchanger before it caused a carbon monoxide issue. Fast, honest, and truly focused on safety.",
  },
  {
    name: "James Vance",
    location: "Millheim, PA",
    source: "Google Review",
    rating: 5,
    text: "As a small business owner, I need HVAC repairs done immediately. Myers Heating & Cooling has serviced our rooftop units twice now. Always prompt, honest diagnostic pricing, and highly reliable workmanship.",
  },
];

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4 },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.4 },
    }),
  };

  return (
    <section className="py-20 bg-bg-light border-b border-secondary/10 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Summary Box */}
          <div className="lg:col-span-4 flex flex-col gap-5 shrink-0">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Customer Testimonials
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
              What Your Neighbors Say About Myers
            </h2>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              We take pride in our 5-star reputation. Read honest feedback from residential and commercial clients across Rebersburg and Centre County.
            </p>

            {/* Social Review Badges */}
            <div className="flex gap-4 mt-2">
              <div className="flex-1 bg-white p-4 rounded-2xl border border-secondary/10 shadow-sm flex flex-col items-center justify-center">
                <span className="font-heading font-extrabold text-2xl text-primary">5.0</span>
                <div className="flex gap-0.5 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">
                  Google Reviews
                </span>
              </div>

              <div className="flex-1 bg-white p-4 rounded-2xl border border-secondary/10 shadow-sm flex flex-col items-center justify-center">
                <span className="font-heading font-extrabold text-2xl text-primary">5.0</span>
                <div className="flex gap-0.5 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">
                  Facebook Rating
                </span>
              </div>
            </div>
          </div>

          {/* Right Animated Review Slider */}
          <div className="lg:col-span-8 flex flex-col gap-6 justify-center relative min-h-[320px]">
            <div className="absolute top-0 right-4 text-secondary/10 pointer-events-none">
              <Quote className="h-36 w-36 fill-current" />
            </div>

            <div className="relative overflow-hidden w-full min-h-[220px] flex items-center bg-white p-8 md:p-10 rounded-3xl border border-secondary/10 shadow-md">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full flex flex-col gap-4"
                >
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-accent">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-base md:text-lg text-text-main italic font-medium leading-relaxed">
                    "{testimonials[activeIndex].text}"
                  </p>

                  {/* Reviewer Details */}
                  <div className="flex justify-between items-center border-t border-secondary/10 pt-4 mt-2">
                    <div className="flex flex-col">
                      <span className="font-heading font-extrabold text-sm md:text-base text-primary">
                        {testimonials[activeIndex].name}
                      </span>
                      <span className="text-xs text-text-muted font-semibold">
                        {testimonials[activeIndex].location}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-full">
                      {testimonials[activeIndex].source}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider controls */}
            <div className="flex gap-3 justify-end pr-2">
              <button
                onClick={handlePrev}
                className="p-3 bg-white border border-secondary/15 hover:bg-bg-light text-primary hover:text-secondary rounded-xl shadow-sm transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 bg-white border border-secondary/15 hover:bg-bg-light text-primary hover:text-secondary rounded-xl shadow-sm transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

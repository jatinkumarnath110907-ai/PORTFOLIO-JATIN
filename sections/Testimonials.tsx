"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "../lib/utils";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Autoplay interval every 6 seconds
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[20%] right-[-15%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-purple-glow uppercase">
            Endorsements
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Client & Academic Testimonials
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-purple-glow to-cyan-glow rounded-full mt-2" />
        </div>

        {/* Carousel slide */}
        <div className="relative flex flex-col items-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <GlassCard className="p-8 md:p-12 relative flex flex-col space-y-6 md:space-y-8 items-center text-center">
                {/* Decorative Quote Icon */}
                <div className="absolute top-6 left-6 md:top-8 md:left-8 text-secondary/30 select-none">
                  <Quote size={50} className="transform rotate-180" />
                </div>

                {/* Profile Image Representation */}
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-electric-blue to-purple-glow flex items-center justify-center border-2 border-border shadow-md select-none font-bold text-white text-lg">
                  {TESTIMONIALS[activeIndex].name[0]}
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg italic text-foreground/90 font-medium leading-relaxed max-w-2xl">
                  &ldquo;{TESTIMONIALS[activeIndex].text}&rdquo;
                </p>

                {/* Author Info & Rating */}
                <div className="space-y-2">
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-foreground">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {TESTIMONIALS[activeIndex].designation}, {TESTIMONIALS[activeIndex].company}
                    </p>
                  </div>
                  
                  {/* Rating stars */}
                  <div className="flex justify-center items-center gap-1 text-yellow-500">
                    {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-500" />
                    ))}
                  </div>
                </div>

              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-4.5 mt-8 select-none">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-secondary/35 hover:bg-secondary/65 border border-border/50 text-foreground transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Bullets indicator */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all cursor-pointer",
                    activeIndex === idx ? "w-5 bg-electric-blue" : "bg-border/60"
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-secondary/35 hover:bg-secondary/65 border border-border/50 text-foreground transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

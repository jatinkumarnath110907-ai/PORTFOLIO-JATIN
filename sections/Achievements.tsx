"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ACHIEVEMENTS } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Trophy, Code2, Users, Star } from "lucide-react";

interface CounterProps {
  value: number;
  duration?: number;
}

function Counter({ value, duration = 1200 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start: number | null = null;
    const animateCount = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    requestAnimationFrame(animateCount);
  }, [value, duration, isInView]);

  return <span ref={elementRef}>{count}</span>;
}

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  const iconsMap = [Code2, Trophy, Users, Star];

  return (
    <section id="achievements" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg bottom-[10%] right-[-15%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-purple-glow uppercase">
            Highlights
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Key Achievements & Metrics
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-purple-glow to-cyan-glow rounded-full mt-2" />
        </div>

        {/* Achievements list grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {ACHIEVEMENTS.map((ach, idx) => {
            const Icon = iconsMap[idx % iconsMap.length];
            return (
              <motion.div key={ach.id} variants={cardVariants}>
                <GlassCard className="p-6 text-center space-y-4 hover:border-purple-glow/30 dark:hover:border-purple-glow/20 transition-all duration-300 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Badge Icon */}
                    <div className="w-12 h-12 rounded-full bg-purple-glow/15 flex items-center justify-center mx-auto text-purple-glow">
                      <Icon size={20} />
                    </div>

                    <div className="space-y-1">
                      {/* Metric Name */}
                      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        {ach.title}
                      </h4>
                      {/* Animated counter representation */}
                      <p className="text-3xl md:text-4xl font-extrabold font-mono text-foreground tracking-tight select-none">
                        <Counter value={ach.value} />
                        {ach.suffix}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed pt-2">
                    {ach.description}
                  </p>

                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

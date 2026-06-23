"use client";

import { motion } from "framer-motion";
import { STORY_TIMELINE, PERSONAL_INFO } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Briefcase, BookOpen, GraduationCap, Heart } from "lucide-react";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  const timelineItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 120 } },
  };

  const interests = ["Algorithmic Competitions", "Open Source", "System Programming", "Technical Writing", "Table Tennis", "Coffee Brewing"];

  return (
    <section id="about" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[30%] right-[-10%] w-[40%] h-[40%] bg-cyan-glow/5 rounded-full" />
      <div className="aurora-bg bottom-[10%] left-[-10%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-electric-blue uppercase">
            About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            My Journey & Story
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-electric-blue to-purple-glow rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Bio details */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlassCard className="p-8 space-y-5">
                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                  <div className="flex-grow space-y-4">
                    <h4 className="text-xl font-bold flex items-center gap-2">
                      <Briefcase size={20} className="text-electric-blue" />
                      <span>Who I Am</span>
                    </h4>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      Hi, I&apos;m Jatin. I am currently pursuing my B.Tech in Computer Science and Engineering. From writing compiler parsers in C++ to deploying cloud-native web apps using Next.js, I love translating complex algorithmic thoughts into tangible, functional software.
                    </p>
                  </div>
                  <div className="shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 border-border/80 shadow-sm select-none">
                    <img
                      src="/jatin.jpg"
                      alt="Jatin Kumar Nath"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  My programming foundation was built on competitive coding (Codeforces/LeetCode) which trained me in writing runtime-efficient solutions under high-concurrency restrictions.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlassCard className="p-8 space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2">
                  <BookOpen size={20} className="text-purple-glow" />
                  <span>Career Goals & Focus</span>
                </h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  My long-term aspiration is to work on low-latency systems infrastructure, distributed databases, or backend service optimizations at scale. I am actively seeking software engineering internships where I can contribute to core logic and build alongside high-performing development teams.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlassCard className="p-8 space-y-4">
                <h4 className="text-xl font-bold flex items-center gap-2">
                  <Heart size={20} className="text-cyan-glow" />
                  <span>Personal Interests</span>
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3.5 py-1.5 text-xs font-semibold rounded-full bg-secondary/30 dark:bg-white/[0.03] border border-border/40 hover:border-electric-blue/40 transition-colors"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Right: Vertical Timeline */}
          <div className="lg:col-span-6">
            <div className="relative border-l border-border/60 ml-4 md:ml-6 pl-8 md:pl-10 py-2 space-y-12">
              
              {STORY_TIMELINE.map((item, index) => (
                <motion.div
                  key={index}
                  variants={timelineItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] md:-left-[49px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-background border border-border/80 group-hover:border-electric-blue transition-colors z-10">
                    {index === 0 ? (
                      <GraduationCap size={12} className="text-electric-blue" />
                    ) : index === 1 ? (
                      <Briefcase size={12} className="text-purple-glow" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground group-hover:bg-cyan-glow transition-colors" />
                    )}
                  </div>

                  {/* Glassmorphic Timeline card */}
                  <GlassCard className="p-6 transition-all duration-300 hover:-translate-y-1">
                    <span className="text-xs font-bold text-electric-blue tracking-wide uppercase">
                      {item.year}
                    </span>
                    <h5 className="text-base sm:text-lg font-bold mt-1.5 group-hover:text-electric-blue transition-colors">
                      {item.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section id="experience" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[25%] left-[-15%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />
      <div className="aurora-bg bottom-[25%] right-[-15%] w-[45%] h-[45%] bg-electric-blue/5 rounded-full" />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-electric-blue uppercase">
            Work History
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional Experience
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-electric-blue to-purple-glow rounded-full mt-2" />
        </div>

        {/* Experience Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l border-border/60 ml-3 md:ml-6 pl-8 md:pl-10 space-y-12 py-2"
        >
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              className="relative group"
            >
              {/* Timeline center node dot */}
              <div className="absolute -left-[41px] md:-left-[49px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-background border border-border/80 group-hover:border-electric-blue transition-colors z-10">
                <Briefcase size={12} className="text-electric-blue group-hover:text-cyan-glow transition-colors" />
              </div>

              {/* Glassmorphic card contents */}
              <GlassCard className="p-6 md:p-8 hover:-translate-y-1 hover:border-electric-blue/30 dark:hover:border-electric-blue/20 transition-all duration-300">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-4">
                  <div className="space-y-1">
                    <span className="px-3 py-0.5 rounded text-[10px] font-bold bg-electric-blue/10 border border-electric-blue/20 text-electric-blue uppercase tracking-wider">
                      {exp.type}
                    </span>
                    <h4 className="text-lg md:text-xl font-extrabold tracking-tight text-foreground">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-semibold text-muted-foreground">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-muted-foreground font-medium space-y-1">
                    <span className="flex items-center gap-1.5 sm:justify-end">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin size={13} />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Description bullet points */}
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground list-disc list-outside pl-4 leading-relaxed">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="hover:text-foreground transition-colors">
                      {bullet}
                    </li>
                  ))}
                </ul>

              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

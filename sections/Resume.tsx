"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS, EDUCATION } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Download, Printer, ToggleLeft, ToggleRight, FileText, Briefcase, GraduationCap, Award, Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Resume() {
  const [atsMode, setAtsMode] = useState(false);

  const handlePrint = () => {
    // Hide surrounding components and print layout
    window.print();
  };

  return (
    <section id="resume" className="py-24 relative w-full overflow-hidden border-t border-border/20 print:p-0 print:border-none print:py-0 print:m-0">
      
      {/* Background blobs hidden in print */}
      <div className="aurora-bg top-[20%] right-[-10%] w-[40%] h-[40%] bg-electric-blue/5 rounded-full print:hidden" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10 print:px-0">
        
        {/* Section Header - Hidden in print */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3 print:hidden">
          <h2 className="text-xs font-bold tracking-widest text-cyan-glow uppercase">
            Curriculum Vitae
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Interactive Resume
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-cyan-glow to-electric-blue rounded-full mt-2" />
        </div>

        {/* Action Controls - Hidden in print */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-2xl bg-secondary/20 dark:bg-black/10 border border-border/40 backdrop-blur-md mb-8 print:hidden">
          <div className="flex items-center space-x-3.5">
            <button
              onClick={() => setAtsMode(!atsMode)}
              className="flex items-center gap-2 text-xs font-extrabold text-foreground cursor-pointer"
            >
              {atsMode ? (
                <ToggleRight className="text-electric-blue" size={24} />
              ) : (
                <ToggleLeft className="text-muted-foreground" size={24} />
              )}
              <span>{atsMode ? "ATS Reader Mode (High Contrast)" : "Interactive Mode (Stylized)"}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Native printer trigger */}
            <button
              onClick={handlePrint}
              className="px-4.5 py-2.5 rounded-xl border border-border/60 hover:bg-secondary/40 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>Print Resume</span>
            </button>
            
            {/* Download anchor */}
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download
              className="px-4.5 py-2.5 rounded-xl bg-electric-blue text-white hover:bg-electric-blue/90 text-xs font-bold flex items-center gap-1.5 transition-colors text-center"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Resume Preview Sheet */}
        <AnimatePresence mode="wait">
          {atsMode ? (
            /* ATS high contrast white sheet */
            <motion.div
              key="ats-resume"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="w-full bg-white text-black p-8 md:p-12 border border-slate-300 shadow-xl font-sans"
            >
              <div className="text-center space-y-2 border-b border-black pb-6">
                <h1 className="text-3xl font-bold uppercase tracking-tight">{PERSONAL_INFO.name}</h1>
                <p className="text-sm font-semibold tracking-wide">{PERSONAL_INFO.title}</p>
                <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-700">
                  <span className="flex items-center gap-1"><Mail size={12} /> {PERSONAL_INFO.email}</span>
                  <span className="flex items-center gap-1"><Phone size={12} /> {PERSONAL_INFO.phone}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {PERSONAL_INFO.location}</span>
                  <span className="flex items-center gap-1"><Globe size={12} /> jatin.dev</span>
                </div>
              </div>

              {/* Education section */}
              <div className="mt-8 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 pb-1 flex items-center gap-1.5 text-black">
                  <GraduationCap size={15} />
                  <span>Education</span>
                </h2>
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="space-y-1.5">
                    <div className="flex justify-between font-bold text-xs sm:text-sm">
                      <span>{edu.degree}</span>
                      <span>{edu.period}</span>
                    </div>
                    <p className="text-xs text-slate-700 italic">{edu.institution}</p>
                    {edu.details && <p className="text-[10px] text-slate-500 leading-none">{edu.details}</p>}
                  </div>
                ))}
              </div>

              {/* Experience section */}
              <div className="mt-8 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 pb-1 flex items-center gap-1.5 text-black">
                  <Briefcase size={15} />
                  <span>Professional Experience</span>
                </h2>
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between font-bold text-xs sm:text-sm">
                      <span>{exp.role} - {exp.company}</span>
                      <span>{exp.period}</span>
                    </div>
                    <ul className="list-disc list-outside pl-4 text-xs text-slate-700 space-y-1 leading-relaxed">
                      {exp.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Technical skills */}
              <div className="mt-8 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 pb-1 flex items-center gap-1.5 text-black">
                  <FileText size={15} />
                  <span>Technical Skills</span>
                </h2>
                <div className="text-xs space-y-1.5 text-slate-800">
                  <p><strong>Languages:</strong> C++, Java, Python, JavaScript, HTML/CSS</p>
                  <p><strong>Frameworks & Libraries:</strong> React, Next.js, Node.js, Express, Tailwind CSS</p>
                  <p><strong>Databases & Tools:</strong> MySQL, MongoDB, Git, GitHub, VS Code</p>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Interactive glass designer sheet */
            <motion.div
              key="interactive-resume"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-8 md:p-12 space-y-10 hover:border-border/40 transition-shadow">
                
                {/* Header row */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-border/40 pb-8">
                  <div className="space-y-1.5">
                    <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-sm font-semibold text-electric-blue">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Mail size={13} /> {PERSONAL_INFO.email}</span>
                    <span className="flex items-center gap-1.5"><Phone size={13} /> {PERSONAL_INFO.phone}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={13} /> {PERSONAL_INFO.location}</span>
                    <span className="flex items-center gap-1.5"><Globe size={13} /> jatin.dev</span>
                  </div>
                </div>

                {/* Grid split columns */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                  {/* Left Main details */}
                  <div className="md:col-span-8 space-y-8">
                    
                    {/* Education block */}
                    <div className="space-y-4.5">
                      <h4 className="text-base font-bold flex items-center gap-2 border-b border-border/40 pb-1.5 text-foreground">
                        <GraduationCap size={16} className="text-electric-blue" />
                        <span>Education</span>
                      </h4>
                      <div className="space-y-4">
                        {EDUCATION.map((edu) => (
                          <div key={edu.id} className="space-y-1">
                            <div className="flex items-start justify-between gap-4">
                              <p className="text-sm font-extrabold text-foreground">{edu.degree}</p>
                              <span className="text-[11px] font-mono font-semibold text-muted-foreground whitespace-nowrap">{edu.period}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{edu.institution}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Experience block */}
                    <div className="space-y-5">
                      <h4 className="text-base font-bold flex items-center gap-2 border-b border-border/40 pb-1.5 text-foreground">
                        <Briefcase size={16} className="text-purple-glow" />
                        <span>Experience highlights</span>
                      </h4>
                      <div className="space-y-6">
                        {EXPERIENCES.slice(0, 2).map((exp) => (
                          <div key={exp.id} className="space-y-2">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-sm font-extrabold text-foreground">{exp.role}</p>
                                <p className="text-xs text-muted-foreground">{exp.company}</p>
                              </div>
                              <span className="text-[11px] font-mono font-semibold text-muted-foreground whitespace-nowrap">{exp.period}</span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed pl-1.5 border-l-2 border-border/60">
                              {exp.description[0]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Sidebar skills summary */}
                  <div className="md:col-span-4 space-y-8">
                    <div className="space-y-4.5">
                      <h4 className="text-base font-bold flex items-center gap-2 border-b border-border/40 pb-1.5 text-foreground">
                        <Award size={16} className="text-cyan-glow" />
                        <span>Expertise</span>
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {SKILLS.slice(0, 8).map((skill) => (
                          <span
                            key={skill.name}
                            className="px-2.5 py-1 text-[10px] font-mono font-bold bg-secondary/35 border border-border/50 rounded-lg text-foreground/80"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4.5">
                      <h4 className="text-base font-bold flex items-center gap-2 border-b border-border/40 pb-1.5 text-foreground">
                        <FileText size={16} className="text-yellow-500" />
                        <span>Featured Projects</span>
                      </h4>
                      <div className="space-y-3.5 text-xs">
                        {PROJECTS.slice(0, 2).map((proj) => (
                          <div key={proj.id} className="space-y-0.5">
                            <p className="font-extrabold text-foreground">{proj.title}</p>
                            <p className="text-muted-foreground line-clamp-2">{proj.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

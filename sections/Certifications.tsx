"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CERTIFICATIONS, Certification } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { ShieldCheck, Calendar, ExternalLink, Eye, X, Award } from "lucide-react";

export default function Certifications() {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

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

  return (
    <section id="certifications" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[30%] left-[-15%] w-[45%] h-[45%] bg-cyan-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-cyan-glow uppercase">
            Accreditation
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional Certifications
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-cyan-glow to-electric-blue rounded-full mt-2" />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div key={cert.id} variants={cardVariants}>
              <GlassCard className="p-6 h-full flex flex-col justify-between hover:border-cyan-glow/30 dark:hover:border-cyan-glow/20 hover:-translate-y-1 transition-all duration-300">
                
                <div className="space-y-4">
                  {/* Top row: Logo representation & Date */}
                  <div className="flex items-center justify-between">
                    {/* Simulated Logo branding */}
                    <div className="px-3.5 py-1.5 rounded-lg bg-secondary/40 border border-border/40 font-mono font-extrabold text-[11px] uppercase tracking-wider text-muted-foreground select-none">
                      {cert.logo}
                    </div>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
                      <Calendar size={12} />
                      {cert.date}
                    </span>
                  </div>

                  {/* Info details */}
                  <div className="space-y-1.5">
                    <h4 className="text-base sm:text-lg font-bold tracking-tight text-foreground leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Footer links */}
                <div className="flex items-center gap-4 pt-6 mt-4 border-t border-border/30">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="flex-1 py-2 text-xs font-bold text-foreground bg-secondary/35 border border-border/50 hover:bg-secondary/60 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye size={13} />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 text-xs font-bold text-white bg-electric-blue hover:bg-electric-blue/90 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-center"
                  >
                    <span>Verify</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Certificate Preview Dialog */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-background border border-border/60 rounded-2xl p-6 md:p-8 shadow-2xl"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary/40 border border-border/40 text-muted-foreground hover:text-foreground transition-all cursor-pointer z-10"
                aria-label="Close Preview"
              >
                <X size={18} />
              </button>

              <div className="text-center space-y-6 pt-4">
                <div className="w-12 h-12 rounded-full bg-cyan-glow/15 flex items-center justify-center mx-auto text-cyan-glow">
                  <Award size={24} />
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xl md:text-2xl font-extrabold tracking-tight">
                    {activeCert.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Issued by {activeCert.issuer} • Verified Credential
                  </p>
                </div>

                {/* Simulated Premium Certificate Graphic Representation */}
                <div className="relative aspect-[1.414/1] w-full max-w-md mx-auto bg-slate-50 dark:bg-zinc-900 border-8 border-double border-muted-foreground/30 rounded-lg p-6 flex flex-col justify-between text-left select-none text-black dark:text-white">
                  {/* Decorative background overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.03),transparent)]" />
                  
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">Certificate of Verification</span>
                    <ShieldCheck size={20} className="text-electric-blue" />
                  </div>

                  <div className="space-y-2 py-4">
                    <p className="text-[11px] text-muted-foreground">This certifies that</p>
                    <p className="text-lg md:text-xl font-bold tracking-tight border-b border-border pb-1">Jatin Kumar</p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      has successfully fulfilled the program requirements and is recognized as a certified developer in this domain.
                    </p>
                  </div>

                  <div className="flex justify-between items-end pt-4 border-t border-border/30 text-[9px] text-muted-foreground font-mono">
                    <div>
                      <p>Date: {activeCert.date}</p>
                      <p>ID: CERT-{activeCert.id.toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-electric-blue uppercase">Official Seal</p>
                      <p className="text-[8px]">{activeCert.issuer.split(" ")[0]}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-center">
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-foreground text-background font-bold text-xs flex items-center gap-1.5 hover:bg-foreground/90 transition-all text-center"
                  >
                    <span>View Official Credentials</span>
                    <ExternalLink size={13} />
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

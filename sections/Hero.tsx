"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Download, Send, ChevronDown } from "lucide-react";
import Link from "next/link";
import { PERSONAL_INFO, ACHIEVEMENTS } from "../data/portfolioData";
import RoleSwitcher from "../components/RoleSwitcher";
import MagneticButton from "../components/MagneticButton";
import ParticleBackground from "../components/ParticleBackground";

// Import Three.js scene dynamically with no SSR to avoid server-side document errors
const ThreeHeroScene = dynamic(() => import("../components/ThreeHeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-4 border-t-electric-blue border-r-transparent border-b-transparent border-l-transparent animate-spin" />
    </div>
  ),
});

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Background Interactive Particles */}
      <ParticleBackground />

      {/* Decorative Aurora Glows */}
      <div className="aurora-bg top-[-10%] left-[-10%] w-[50%] h-[50%] bg-electric-blue/15 rounded-full" />
      <div className="aurora-bg bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-purple-glow/10 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left: Content Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          <motion.div
            variants={itemVariants}
            className="px-3.5 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-xs font-semibold text-electric-blue tracking-wide uppercase"
          >
            Available for Internships & Projects
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
          >
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground to-electric-blue">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-medium h-[50px] flex items-center justify-center lg:justify-start"
          >
            <span className="mr-2 text-muted-foreground">I am a</span>
            <RoleSwitcher roles={PERSONAL_INFO.roles} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-muted-foreground max-w-xl font-normal leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 w-full"
          >
            <MagneticButton range={15}>
              <Link
                href="#projects"
                className="px-6 py-3.5 rounded-full bg-electric-blue text-white font-medium text-sm flex items-center gap-2 hover:bg-electric-blue/90 shadow-lg shadow-electric-blue/20 transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </Link>
            </MagneticButton>

            <MagneticButton range={15}>
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                download
                className="px-6 py-3.5 rounded-full bg-secondary/35 border border-border/50 text-foreground font-medium text-sm flex items-center gap-2 hover:bg-secondary/60 transition-all cursor-pointer"
              >
                <Download size={16} />
                <span>Resume</span>
              </a>
            </MagneticButton>

            <MagneticButton range={15}>
              <Link
                href="#contact"
                className="px-6 py-3.5 rounded-full bg-transparent hover:bg-secondary/20 text-foreground text-sm font-semibold flex items-center gap-2 border border-transparent hover:border-border/30 transition-all cursor-pointer"
              >
                <Send size={15} />
                <span>Contact Me</span>
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Statistics counters */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-border/40 w-full"
          >
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.id} className="flex flex-col space-y-1">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">
                  {ach.value}
                  {ach.suffix}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                  {ach.title.split(" ")[0]} {ach.title.split(" ")[1] || ""}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: 3D Sphere Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="lg:col-span-5 h-[350px] sm:h-[450px] flex items-center justify-center relative"
        >
          <ThreeHeroScene />
        </motion.div>
      </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-1.5 animate-bounce pointer-events-none select-none">
        <span className="text-xs text-muted-foreground/60 font-semibold tracking-widest uppercase">Scroll Down</span>
        <ChevronDown size={14} className="text-muted-foreground/60" />
      </div>
    </section>
  );
}

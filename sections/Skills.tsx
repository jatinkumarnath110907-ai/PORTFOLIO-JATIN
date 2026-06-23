"use client";

import { motion } from "framer-motion";
import { SKILLS, Skill } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { useState } from "react";
import { Code, Layout, Server, Database, Settings } from "lucide-react";
import { cn } from "../lib/utils";

interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  colorClass?: string;
}

function CircularProgress({
  percentage,
  size = 64,
  strokeWidth = 5,
  colorClass = "stroke-electric-blue",
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        {/* Track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-border/40 fill-none"
          strokeWidth={strokeWidth}
        />
        {/* Animated fill circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className={cn("fill-none", colorClass)}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[11px] font-bold font-mono">{percentage}%</span>
    </div>
  );
}

export default function Skills() {
  const categories = [
    { name: "Programming", icon: Code, color: "text-electric-blue", progressColor: "stroke-electric-blue" },
    { name: "Frontend", icon: Layout, color: "text-purple-glow", progressColor: "stroke-purple-glow" },
    { name: "Backend", icon: Server, color: "text-cyan-glow", progressColor: "stroke-cyan-glow" },
    { name: "Database", icon: Database, color: "text-yellow-500", progressColor: "stroke-yellow-500" },
    { name: "Tools", icon: Settings, color: "text-pink-500", progressColor: "stroke-pink-500" },
  ];

  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills = activeCategory === "All"
    ? SKILLS
    : SKILLS.filter(skill => skill.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 120 } },
  };

  return (
    <section id="skills" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[20%] left-[-15%] w-[45%] h-[45%] bg-electric-blue/5 rounded-full" />
      <div className="aurora-bg bottom-[20%] right-[-15%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-purple-glow uppercase">
            Technical Arsenal
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Skills & Competencies
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-purple-glow to-cyan-glow rounded-full mt-2" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory("All")}
            className={cn(
              "px-5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer",
              activeCategory === "All"
                ? "bg-foreground text-background border-foreground"
                : "bg-secondary/20 hover:bg-secondary/40 border-border/50 text-muted-foreground hover:text-foreground"
            )}
          >
            Show All
          </button>
          
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "px-5 py-2 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer",
                  activeCategory === cat.name
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : "bg-secondary/20 hover:bg-secondary/40 border-border/50 text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon size={13} className={cat.color} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {filteredSkills.map((skill) => {
            const catInfo = categories.find((c) => c.name === skill.category) || categories[0];
            const Icon = catInfo.icon;
            
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="group"
              >
                <GlassCard className="p-5 flex flex-col items-center text-center space-y-4 hover:border-electric-blue/30 dark:hover:border-electric-blue/20 transition-all duration-300">
                  
                  {/* Category icon tag */}
                  <div className="flex items-center gap-1">
                    <Icon size={12} className={catInfo.color} />
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                      {skill.category}
                    </span>
                  </div>

                  {/* Circular progress ring */}
                  <CircularProgress
                    percentage={skill.level}
                    colorClass={catInfo.progressColor}
                  />

                  {/* Skill name */}
                  <h4 className="text-sm font-bold text-foreground group-hover:text-electric-blue transition-colors">
                    {skill.name}
                  </h4>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Experience comparison bar list */}
        <div className="mt-16 max-w-3xl mx-auto">
          <GlassCard className="p-8 space-y-6">
            <h4 className="text-lg font-bold text-center mb-6">Experience Level Distribution</h4>
            <div className="space-y-4.5">
              {[
                { label: "Systems Development & Algorithms (C++, Java)", val: 90, color: "bg-electric-blue" },
                { label: "Full-Stack Web (React, Next.js, Node.js)", val: 85, color: "bg-purple-glow" },
                { label: "Database Architecture (MySQL, MongoDB)", val: 78, color: "bg-cyan-glow" }
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-muted-foreground">{bar.label}</span>
                    <span className="font-mono">{bar.val}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-secondary/40 overflow-hidden">
                    <motion.div
                      className={cn("h-full rounded-full", bar.color)}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

      </div>
    </section>
  );
}

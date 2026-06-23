"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Github, Linkedin, Instagram, Twitter } from "../components/Icons";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full py-12 border-t border-border/40 bg-secondary/5 dark:bg-black/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Branding & Location */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
          <p className="text-sm font-semibold text-foreground/90">
            {PERSONAL_INFO.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
          </p>
        </div>

        {/* Middle: Social Links */}
        <div className="flex items-center space-x-5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary/15 hover:bg-secondary/40 border border-border/40 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-300"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary/15 hover:bg-secondary/40 border border-border/40 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-300"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={PERSONAL_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary/15 hover:bg-secondary/40 border border-border/40 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-300"
            aria-label="Instagram Profile"
          >
            <Instagram size={18} />
          </a>
          <a
            href={PERSONAL_INFO.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-secondary/15 hover:bg-secondary/40 border border-border/40 text-foreground/80 hover:text-foreground hover:scale-110 transition-all duration-300"
            aria-label="Twitter Profile"
          >
            <Twitter size={18} />
          </a>
        </div>

        {/* Right: Scroll to Top */}
        <div className="flex flex-col items-center md:items-end space-y-2">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name.split(" ")[0]}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="group p-2 rounded-full bg-secondary/25 border border-border/50 text-foreground/80 hover:text-foreground hover:bg-secondary/50 flex items-center gap-1 text-xs font-medium transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}

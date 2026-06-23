"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "../components/ThemeToggle";
import { PERSONAL_INFO } from "../data/portfolioData";
import { cn } from "../lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-40 transition-all duration-300",
        scrolled
          ? "py-3 bg-background/60 dark:bg-background/50 border-b border-border/40 backdrop-blur-md shadow-sm"
          : "py-5 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo/Name */}
        <Link href="/#home" className="group flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-electric-blue"></span>
          </span>
          <span className="font-semibold text-lg tracking-tight hover:text-electric-blue transition-colors">
            {PERSONAL_INFO.name.split(" ")[0]}
            <span className="text-purple-glow">.</span>
            <span className="text-cyan-glow">dev</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground/75 hover:text-foreground hover:scale-105 transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/blog"
            className="text-foreground/75 hover:text-foreground flex items-center gap-0.5 hover:scale-105 transition-all duration-200"
          >
            Blog <ArrowUpRight size={13} className="text-muted-foreground" />
          </Link>
          <Link
            href="/dashboard"
            className="text-foreground/75 hover:text-foreground flex items-center gap-0.5 hover:scale-105 transition-all duration-200"
          >
            Stats <ArrowUpRight size={13} className="text-muted-foreground" />
          </Link>
        </nav>

        {/* Right side widgets */}
        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="px-4 py-2 rounded-full text-xs font-semibold bg-foreground text-background hover:bg-foreground/90 active:scale-95 transition-all"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center space-x-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full bg-secondary/30 border border-border/50 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden w-full bg-background/95 border-b border-border/50 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-border/30" />
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-foreground/80 hover:text-foreground flex items-center justify-between"
              >
                <span>Blog Articles</span>
                <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-foreground/80 hover:text-foreground flex items-center justify-between"
              >
                <span>Dashboard Stats</span>
                <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-foreground text-background font-semibold text-sm transition-all"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

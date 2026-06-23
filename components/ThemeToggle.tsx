"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-10 h-10 rounded-full bg-secondary/40 border border-border/40" />;
  }

  const isDark = theme === "dark" || (theme === "system" && resolvedTheme === "dark");

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2 w-10 h-10 rounded-full flex items-center justify-center bg-secondary/20 hover:bg-secondary/40 border border-border/50 transition-all duration-300 backdrop-blur-md shadow-sm outline-none cursor-pointer"
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 135 : 0, scale: isDark ? 0 : 1, opacity: isDark ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
        className="absolute text-yellow-500"
      >
        <Sun size={20} className="fill-yellow-500/10" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : -135, scale: isDark ? 1 : 0, opacity: isDark ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 15 }}
        className="absolute text-indigo-400"
      >
        <Moon size={20} className="fill-indigo-400/10" />
      </motion.div>
    </button>
  );
}

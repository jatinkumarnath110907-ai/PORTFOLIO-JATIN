"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 180, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Only enable on desktop screens
    if (typeof window === "undefined" || window.innerWidth < 1024) return;
    
    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.getAttribute("role") === "button"
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener("mousemove", moveMouse);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Lagging outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-electric-blue pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          scale: hovered ? 1.5 : 1,
          borderColor: hovered ? "var(--color-cyan-glow)" : "var(--color-electric-blue)",
          backgroundColor: hovered ? "rgba(16, 185, 129, 0.15)" : "rgba(0, 0, 0, 0)",
        }}
      />
      {/* Responsive inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-cyan-glow rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          x: useSpring(mouseX, { damping: 35, stiffness: 350 }),
          y: useSpring(mouseY, { damping: 35, stiffness: 350 }),
          scale: hovered ? 0.5 : 1,
        }}
      />
    </>
  );
}

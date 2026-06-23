"use client";

import { useEffect, useState } from "react";

interface RoleSwitcherProps {
  roles: string[];
}

export default function RoleSwitcher({ roles }: RoleSwitcherProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    let timer: NodeJS.Timeout;

    const tick = () => {
      if (!isDeleting) {
        const nextText = fullText.substring(0, currentText.length + 1);
        setCurrentText(nextText);
        if (nextText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2200);
          return;
        }
      } else {
        const nextText = fullText.substring(0, currentText.length - 1);
        setCurrentText(nextText);
        if (nextText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      const speed = isDeleting ? 30 : 60;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, isDeleting ? 30 : 80);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles]);

  return (
    <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-electric-blue via-purple-glow to-cyan-glow font-extrabold select-none">
      {currentText}
      <span className="inline-block ml-1 w-[3px] h-[1.1em] bg-foreground/70 align-middle animate-pulse" />
    </span>
  );
}

"use client";

import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Shell({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("petlife-dark");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const isDark = stored !== null ? stored === "true" : prefersDark;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("petlife-dark", String(next));
    document.documentElement.classList.toggle("dark", next);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header darkMode={darkMode} onToggleDark={toggleDark} />
      <AnimatePresence mode="wait">
        <motion.main
          key="main"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="pb-24 px-4 pt-4 max-w-2xl mx-auto"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <BottomNav />
    </div>
  );
}

"use client";

import { Sun, Moon, Bell, Search } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export function Header({ darkMode, onToggleDark }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 glass border-b border-border/40">
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md shadow-primary-400/30"
          >
            <span className="text-white text-lg">🐾</span>
          </motion.div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">PetLife</h1>
            <p className="text-xs text-muted-foreground">Your pet companion</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl hover:bg-muted transition-colors"
          >
            <Search className="w-[18px] h-[18px] text-muted-foreground" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl hover:bg-muted transition-colors relative"
          >
            <Bell className="w-[18px] h-[18px] text-muted-foreground" />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-card-dark" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleDark}
            className="p-2.5 rounded-xl hover:bg-muted transition-colors"
          >
            {darkMode ? (
              <Sun className="w-[18px] h-[18px] text-muted-foreground" />
            ) : (
              <Moon className="w-[18px] h-[18px] text-muted-foreground" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
}

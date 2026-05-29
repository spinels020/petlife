"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function WelcomeBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Hello, <span className="gradient-primary bg-clip-text text-transparent">Pet Parent</span> 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your fur babies are doing great today!
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          className="p-2.5 rounded-2xl bg-primary-100 dark:bg-primary-900/30"
        >
          <Sparkles className="w-5 h-5 text-primary-500" />
        </motion.button>
      </div>
    </motion.div>
  );
}

"use client";

import { Home, Heart, Camera, Sparkles, Settings, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Health", href: "/reminders", icon: Heart },
  { label: "", href: "/pets/new", icon: Plus, isPrimary: true },
  { label: "Memories", href: "/memories", icon: Camera },
  { label: "AI Help", href: "/ai", icon: Sparkles },
];

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/40 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          if (item.isPrimary) {
            return (
              <motion.button
                key={item.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => router.push(item.href)}
                className="p-3 rounded-2xl gradient-primary text-white shadow-lg shadow-primary-400/30 -mt-6"
              >
                <Icon className="w-5 h-5" />
              </motion.button>
            );
          }

          return (
            <motion.button
              key={item.href}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push(item.href)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors",
                isActive
                  ? "text-primary-500"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 w-1 h-1 rounded-full bg-primary-500"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

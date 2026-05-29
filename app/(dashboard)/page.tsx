"use client";

import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { PetCarousel } from "@/components/dashboard/PetCarousel";
import { UpcomingReminders } from "@/components/dashboard/UpcomingReminders";
import { RecentMemories } from "@/components/dashboard/RecentMemories";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MOCK_PETS, MOCK_REMINDERS, MOCK_MEMORIES } from "@/lib/constants";
import { CalendarDays, Activity, Heart, TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const quickActions = [
  { label: "Add Memory", icon: "📸", color: "from-amber-400 to-orange-400" },
  { label: "Log Weight", icon: "⚖️", color: "from-emerald-400 to-teal-400" },
  { label: "Vet Visit", icon: "🏥", color: "from-blue-400 to-indigo-400" },
  { label: "Feeding", icon: "🍖", color: "from-pink-400 to-rose-400" },
];

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <motion.div
      variants={stagger}
      initial="initial"
      animate="animate"
      className="space-y-5"
    >
      <motion.div variants={fadeUp}>
        <WelcomeBanner />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={fadeUp}
        className="grid grid-cols-4 gap-2.5"
      >
        {quickActions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-card dark:bg-card-dark border border-border/40 hover:shadow-md transition-shadow"
          >
            <span className="text-2xl">{action.icon}</span>
            <span className="text-[10px] font-medium text-foreground/70">
              {action.label}
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* Pet Carousel */}
      <motion.div variants={fadeUp}>
        <PetCarousel pets={MOCK_PETS} />
      </motion.div>

      {/* Health Summary */}
      <motion.div variants={fadeUp}>
        <Card padding="lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent-500" />
              Health Overview
            </h3>
            <Badge variant="success" size="sm" dot>
              All good
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-accent-50 dark:bg-accent-900/20">
              <div className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-800/30 flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent-500" />
              </div>
              <div>
                <p className="text-lg font-bold">3</p>
                <p className="text-[10px] text-muted-foreground">Vaccines Up to Date</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-primary-50 dark:bg-primary-900/20">
              <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-800/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="text-lg font-bold">Stable</p>
                <p className="text-[10px] text-muted-foreground">Weight Trend</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Upcoming Reminders */}
      <motion.div variants={fadeUp}>
        <UpcomingReminders reminders={MOCK_REMINDERS} />
      </motion.div>

      {/* Recent Memories */}
      <motion.div variants={fadeUp}>
        <RecentMemories memories={MOCK_MEMORIES} />
      </motion.div>

      {/* Weekly Summary */}
      <motion.div variants={fadeUp}>
        <Card padding="lg" hover>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-soft flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">This Week</h3>
                <p className="text-xs text-muted-foreground">
                  5 memories · 2 checkups · Happy pets
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

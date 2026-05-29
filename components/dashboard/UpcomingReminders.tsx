"use client";

import { Reminder } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { formatRelativeDate } from "@/lib/utils";
import { Syringe, Pill, Stethoscope, Bell, Utensils, HeartPulse, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  vaccine: Syringe,
  deworming: Pill,
  feeding: Utensils,
  vet_visit: Stethoscope,
  medication: HeartPulse,
  custom: Bell,
};

const urgencyStyles: Record<string, { variant: "danger" | "warning" | "info"; label: string }> = {
  imminent: { variant: "danger", label: "Soon" },
  upcoming: { variant: "warning", label: "Upcoming" },
  planned: { variant: "info", label: "Planned" },
};

function getUrgency(dateStr: string) {
  const now = Date.now();
  const diff = new Date(dateStr).getTime() - now;
  const days = diff / (1000 * 60 * 60 * 24);
  if (days <= 3) return "imminent";
  if (days <= 7) return "upcoming";
  return "planned";
}

interface UpcomingRemindersProps {
  reminders: Reminder[];
}

export function UpcomingReminders({ reminders }: UpcomingRemindersProps) {
  if (reminders.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold">Upcoming</h2>
        <button className="text-xs text-primary-500 font-medium flex items-center gap-0.5 hover:underline">
          View all <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {reminders.map((reminder, i) => {
          const Icon = iconMap[reminder.reminder_type] || Bell;
          const urgency = getUrgency(reminder.due_date);

          return (
            <motion.div
              key={reminder.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex-shrink-0 w-[260px]"
            >
              <Card hover padding="md">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-muted">
                    <Icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="text-sm font-semibold truncate">
                        {reminder.title}
                      </h4>
                      <Badge
                        variant={urgencyStyles[urgency].variant}
                        size="sm"
                      >
                        {urgencyStyles[urgency].label}
                      </Badge>
                    </div>
                    {reminder.description && (
                      <p className="text-xs text-muted-foreground truncate mb-1.5">
                        {reminder.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <Avatar name={reminder.pet_name || ""} size="sm" />
                      <span className="text-xs text-muted-foreground">
                        {reminder.pet_name} · {formatRelativeDate(reminder.due_date)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

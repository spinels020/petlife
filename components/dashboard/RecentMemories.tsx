"use client";

import { DiaryEntry } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { moodEmojis, formatDate, formatRelativeDate } from "@/lib/utils";
import { Image, MoreHorizontal, Heart, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface RecentMemoriesProps {
  memories: DiaryEntry[];
}

export function RecentMemories({ memories }: RecentMemoriesProps) {
  if (memories.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold">Recent Memories</h2>
        <button className="text-xs text-primary-500 font-medium flex items-center gap-0.5 hover:underline">
          See all <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {memories.slice(0, 4).map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card hover padding="none" className="overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                {entry.photos.length > 0 ? (
                  <img
                    src={entry.photos[0]}
                    alt={entry.title || ""}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
                    <Image className="w-8 h-8" />
                    <span className="text-[10px]">
                      {entry.mood ? moodEmojis[entry.mood] : "No photo"}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3">
                {entry.title && (
                  <h4 className="text-sm font-semibold truncate mb-0.5">
                    {entry.title}
                  </h4>
                )}
                {entry.content && (
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {entry.content}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    {formatRelativeDate(entry.entry_date)}
                  </span>
                  {entry.mood && (
                    <span className="text-sm">
                      {moodEmojis[entry.mood]}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {memories.length > 4 && (
        <button className="w-full mt-3 py-2.5 text-sm text-muted-foreground hover:text-foreground font-medium rounded-2xl border border-border/50 hover:bg-muted transition-colors">
          Show {memories.length - 4} more memories
        </button>
      )}
    </section>
  );
}

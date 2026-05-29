"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Pet } from "@/lib/types";
import { formatAge, daysTogether, formatWeight } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";

interface PetCarouselProps {
  pets: Pet[];
}

export function PetCarousel({ pets }: PetCarouselProps) {
  const [current, setCurrent] = useState(0);

  if (pets.length === 0) return null;

  const pet = pets[current];

  const goTo = (index: number) => {
    setCurrent((index + pets.length) % pets.length);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={pet.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Card className="overflow-hidden !p-0">
            <div className="relative p-5 pb-6">
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-primary-400/10 via-accent-300/10 to-accent-200/10 dark:from-primary-800/20 dark:via-accent-800/20" />

              <div className="relative flex items-center gap-4 mb-4">
                <Avatar name={pet.name} src={pet.avatar_url} size="xl" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold truncate">{pet.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatAge(pet.birthday)} · {pet.breed}
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    {pet.gender === "male" ? "♂" : "♀"} {pet.color}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <QuickStat
                  label="Weight"
                  value={pet.weight ? formatWeight(pet.weight) : "--"}
                  icon="⚖️"
                />
                <QuickStat
                  label="Next Vax"
                  value={pet.weight ? "Upcoming" : "--"}
                  icon="💉"
                />
                <QuickStat
                  label="Days together"
                  value={String(daysTogether(pet.birthday))}
                  icon="❤️"
                />
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {pets.length > 1 && (
        <>
          <button
            onClick={() => goTo(current - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-card-dark/80 backdrop-blur-md shadow-md flex items-center justify-center hover:scale-110 transition-transform z-10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => goTo(current + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-card-dark/80 backdrop-blur-md shadow-md flex items-center justify-center hover:scale-110 transition-transform z-10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="flex justify-center gap-1.5 mt-3">
            {pets.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 bg-primary-500"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuickStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="text-center p-2.5 rounded-xl bg-muted/50 dark:bg-muted/20">
      <span className="text-lg">{icon}</span>
      <p className="text-sm font-bold mt-0.5">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}

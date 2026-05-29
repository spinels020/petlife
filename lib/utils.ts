import { differenceInDays, differenceInMonths, differenceInYears, format, isToday, isTomorrow, addDays, isPast } from "date-fns";

export function cn(...classes: unknown[]): string {
  return classes.filter(Boolean).join(" ");
}

export function calculateAge(birthday: string): { years: number; months: number } {
  const now = new Date();
  const birth = new Date(birthday);
  const years = differenceInYears(now, birth);
  const remainingMonths = differenceInMonths(now, birth) % 12;
  return { years, months: remainingMonths };
}

export function formatAge(birthday: string): string {
  const { years, months } = calculateAge(birthday);
  if (years === 0) {
    return `${months} months`;
  }
  if (months === 0) {
    return `${years} ${years === 1 ? "year" : "years"}`;
  }
  return `${years}y ${months}m`;
}

export function daysTogether(birthday: string): number {
  return differenceInDays(new Date(), new Date(birthday));
}

export function formatDate(date: string, pattern = "MMM d, yyyy"): string {
  return format(new Date(date), pattern);
}

export function formatRelativeDate(date: string): string {
  const d = new Date(date);
  if (isToday(d)) return "Today";
  if (isTomorrow(d)) return "Tomorrow";
  if (isPast(addDays(d, 1))) {
    const days = differenceInDays(new Date(), d);
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return format(d, "MMM d");
  }
  const days = differenceInDays(d, new Date());
  if (days <= 7) return `In ${days} days`;
  return format(d, "MMM d");
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function formatWeight(weight: number): string {
  return `${weight.toFixed(1)} kg`;
}

export function getReminderIcon(type: string): string {
  const icons: Record<string, string> = {
    vaccine: "syringe",
    deworming: "pill",
    feeding: "utensils",
    vet_visit: "stethoscope",
    medication: "heart-pulse",
    custom: "bell",
  };
  return icons[type] || "bell";
}

export const moodEmojis: Record<string, string> = {
  happy: "😊",
  calm: "😌",
  sad: "😢",
  excited: "🤩",
  playful: "🎾",
  lazy: "😴",
};

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function calcLevel(xp: number): number {
  // Cada nivel requiere 200 XP adicionales
  return Math.floor(xp / 200) + 1;
}

export function xpToNextLevel(xp: number): { current: number; needed: number } {
  const level = calcLevel(xp);
  const needed = level * 200;
  const current = xp - (level - 1) * 200;
  return { current, needed };
}

export function formatRelativeDate(date: Date): string {
  const diff = Date.now() - date.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

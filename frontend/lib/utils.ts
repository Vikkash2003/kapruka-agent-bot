// lib/utils.ts

import { v4 as uuidv4 } from "uuid";

/**
 * Format a price in LKR, e.g. "LKR 1,450"
 */
export function formatPrice(amount: number): string {
  return `LKR ${amount.toLocaleString("en-LK")}`;
}

/**
 * Format a Date object into a 12-hour time string, e.g. "2:34 PM"
 */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-LK", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return uuidv4();
}

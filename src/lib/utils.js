import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function sanitizeDecimalInput(rawValue) {
  const normalized = rawValue.replace(",", ".");
  if (/^\d*\.?\d*$/.test(normalized)) return normalized;
  return null;
}

export function blockNonNumericKeys(e) {
  if (["e", "E", "+", "-"].includes(e.key)) {
    e.preventDefault();
  }
}

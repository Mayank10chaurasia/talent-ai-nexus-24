import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function formatSalaryAmount(amount: number): string {
  if (amount >= 1000) {
    const k = amount / 1000;
    return `$${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `$${amount.toLocaleString()}`;
}

export function formatSalaryRange(min?: number | null, max?: number | null): string {
  const hasMin = typeof min === "number" && Number.isFinite(min) && min > 0;
  const hasMax = typeof max === "number" && Number.isFinite(max) && max > 0;
  if (!hasMin && !hasMax) return "Not disclosed";
  if (hasMin && hasMax) {
    if (min === max) return formatSalaryAmount(min);
    return `${formatSalaryAmount(min)} – ${formatSalaryAmount(max)}`;
  }
  return formatSalaryAmount((hasMin ? min : max)!);
}

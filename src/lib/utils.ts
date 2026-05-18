import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format phone number for tel: href */
export function formatPhoneHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

/** Format email for mailto: href */
export function formatEmailHref(email: string) {
  return `mailto:${email}`;
}

/** Slugify a string */
export function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Stagger delay classes for animations */
export function staggerDelay(index: number, base = 100): string {
  return `[animation-delay:${index * base}ms]`;
}

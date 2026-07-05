import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Prefix an internal absolute path (e.g. "/dentist-midrand") with the deploy
 * base path so links work when the site is hosted under a sub-path
 * (GitHub Pages). Hash links and external URLs are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith("/")) return path; // hash, tel:, mailto:, http…
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path}`;
}

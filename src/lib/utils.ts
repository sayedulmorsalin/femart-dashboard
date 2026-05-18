import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getMediaUrl(path: string | undefined) {
  if (!path) return "/placeholder.webp";
  if (path.startsWith("http")) return path;
  
  const domain = process.env.NEXT_PUBLIC_ASSETS_DOMAIN || "https://assets.femart.shop";
  // Ensure no double slashes
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${domain}/${cleanPath}`;
}

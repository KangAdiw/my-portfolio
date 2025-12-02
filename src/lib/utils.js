import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Fungsi ini menggabungkan class dan memprioritaskan class terakhir jika ada konflik
// Contoh: cn("bg-red-500", isError && "bg-red-800", "p-4")
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

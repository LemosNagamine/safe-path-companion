// juntador de classes tailwind com merge inteligente (evita duplicata tipo "p-2 p-4")
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...classes: ClassValue[]) {
  return twMerge(clsx(classes));
}

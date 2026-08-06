import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function delay(seconds: number = 1) {
  await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

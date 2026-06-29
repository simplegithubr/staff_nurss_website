import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDirection(lang: string): 'ltr' | 'rtl' {
  return lang === 'ur' || lang === 'sd' ? 'rtl' : 'ltr';
}

export function getFontClass(lang: string): string {
  switch (lang) {
    case 'ur':
      return 'font-urdu';
    case 'sd':
      return 'font-sindhi';
    default:
      return 'font-sans';
  }
}

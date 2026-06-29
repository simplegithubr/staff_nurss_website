export type Language = 'en' | 'ur' | 'sd';

export interface Translation {
  en: string;
  ur: string;
  sd: string;
}

export interface NavigationItem {
  label: Translation;
  href: string;
}

export interface ServiceItem {
  title: Translation;
  description: Translation;
  icon: string;
}

export interface StatItem {
  value: string;
  label: Translation;
}

export interface TimelineItem {
  year: string;
  title: Translation;
  description: Translation;
}

export interface TestimonialItem {
  name: Translation;
  role: Translation;
  content: Translation;
  image: string;
}

export interface GalleryItem {
  image: string;
  title: Translation;
  category: Translation;
}

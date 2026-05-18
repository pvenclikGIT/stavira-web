export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface Review {
  id: string;
  name: string;
  project: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  initials: string;
  date: string; // "YYYY-MM"
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: string;
  duration: string;
  year: number;
  description: string;
  imageUrl: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  description: string;
  consent: boolean;
}

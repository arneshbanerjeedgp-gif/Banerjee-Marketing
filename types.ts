import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: ReactNode;
  colSpan?: string; // Tailwind class for grid layout
}

export interface ClientLogo {
  name: string;
  url: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

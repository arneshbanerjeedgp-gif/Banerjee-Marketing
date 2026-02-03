import React from 'react';
import { NavItem, ServiceItem, ClientLogo, Testimonial } from './types';
import { BarChart3, Globe, Zap, Target, PenTool, Search } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'AI Strategy', href: '#ai-audit' },
  { label: 'About', href: '#about' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Performance Marketing',
    description: 'Data-driven campaigns that convert. We utilize proprietary algorithms to maximize ROAS across Meta, Google, and TikTok.',
    icon: <BarChart3 className="w-6 h-6" />,
    colSpan: 'md:col-span-2'
  },
  {
    title: 'SEO & Organic Growth',
    description: 'Dominate search results with our technical SEO audits and content velocity frameworks.',
    icon: <Search className="w-6 h-6" />,
    colSpan: 'md:col-span-1'
  },
  {
    title: 'Brand Identity',
    description: 'Crafting visual systems that resonate. From logo design to full brand guidelines.',
    icon: <PenTool className="w-6 h-6" />,
    colSpan: 'md:col-span-1'
  },
  {
    title: 'Web Experience',
    description: 'High-performance websites built for conversion and speed. Next.js, Webflow, and Shopify experts.',
    icon: <Globe className="w-6 h-6" />,
    colSpan: 'md:col-span-2'
  },
];

export const CLIENTS: ClientLogo[] = [
  { name: 'Acme Corp', url: 'https://picsum.photos/100/40?random=1' },
  { name: 'Global Tech', url: 'https://picsum.photos/100/40?random=2' },
  { name: 'Nebula', url: 'https://picsum.photos/100/40?random=3' },
  { name: 'FoxRun', url: 'https://picsum.photos/100/40?random=4' },
  { name: 'Apex', url: 'https://picsum.photos/100/40?random=5' },
  { name: 'Circle', url: 'https://picsum.photos/100/40?random=6' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Banerjee Marketing didn't just run ads; they completely restructured our revenue engine. Our Q4 ROI was up 300% and we finally understand our attribution.",
    author: "Nilanjan Saha",
    role: "Owner",
    company: "City Gym"
  },
  {
    quote: "The visual identity work was world-class. They captured exactly what we couldn't articulate.",
    author: "Marcus Chen",
    role: "Founder",
    company: "Lumina Health"
  }
];
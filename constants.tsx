
import React from 'react';
import { CategoryItemProps, ServiceCardProps, PortfolioItemProps, FAQItemProps } from './types';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' }
];

export const CATEGORIES: CategoryItemProps[] = [
  { label: 'British Colonial', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400' },
  { label: 'Classical Villa', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=400' },
  { label: 'Contemporary', image: 'https://images.unsplash.com/photo-1600607687940-472f6b69575a?auto=format&fit=crop&q=80&w=400' },
  { label: 'Modern', image: 'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=400' },
  { label: 'Traditional', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400' },
  { label: 'Vernacular', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=400' }
];

export const SERVICES: ServiceCardProps[] = [
  {
    title: 'Architecture',
    description: 'We offer architectural services for residential and commercial projects. We specialize in luxury villas, bungalows, and row house designs.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Construction',
    description: 'If you have a design ready, our experts can help you convert the blueprint into reality with high-quality construction services.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Interior Design',
    description: 'From hand-selecting materials to meticulously curating furniture, we craft luxurious spaces that merge luxury with practicality.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
  }
];

export const PORTFOLIO: PortfolioItemProps[] = [
  { id: '1', title: 'The Santosh Residence', client: 'Mr. Santosh', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200' },
  { id: '2', title: 'Urban Loft Project', client: 'Mr. Jayachandra', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
  { id: '3', title: 'Modern Estate', client: 'Mr. Aditya', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: '4', title: 'Brindavanam Villa', client: 'The Brindavans', image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=800' }
];

export const FAQS: FAQItemProps[] = [
  { question: 'What specific types of residential design services do you offer?', answer: 'We specialize in custom villas, modern bungalows, row houses, and sustainable housing solutions tailored to client needs.' },
  { question: 'What is the timeline for completing a project?', answer: 'Timelines vary based on scope, but a typical residential project takes between 12-18 months from design to handover.' },
  { question: 'Do you work with clients outside your home city?', answer: 'Yes, we handle remote consultations and travel for premium projects across the country.' },
  { question: 'How do you handle unexpected challenges during construction?', answer: 'Our site managers and architects provide constant oversight to proactively address site-specific hurdles immediately.' }
];

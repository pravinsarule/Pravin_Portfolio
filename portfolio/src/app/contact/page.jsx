import React from 'react';
import ContactClient from '../../components/ContactClient';

export const metadata = {
  title: 'Contact',
  description:
    'Contact Pravin Sarule for AI engineering consulting, Generative AI & RAG application development, or full-time engineering roles.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}


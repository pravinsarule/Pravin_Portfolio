import React from 'react';
import HomeClient from '../components/HomeClient';
import { faqs, siteUrl } from '../data/portfolioData';

export const metadata = {
  title: 'Pravin Sarule — AI Engineer | Generative AI & LLM Applications',
  description:
    'Portfolio of Pravin Sarule, AI Engineer specializing in RAG workflows, AI agents, Python/FastAPI, Node.js, React.js, Next.js, and Google Cloud.',
  alternates: {
    canonical: '/',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
  url: siteUrl,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}


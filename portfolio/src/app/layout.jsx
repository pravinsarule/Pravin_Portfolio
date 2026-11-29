import React from 'react';
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../context/ThemeContext';
import { ScrollProgress } from '../components/MotionPrimitives';
import Header from '../components/header';
import Footer from '../components/footer';
import { education, profile, siteUrl } from '../data/portfolioData';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — AI Engineer | Generative AI & LLM Applications`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    'Pravin Sarule',
    'AI Engineer',
    'Generative AI Engineer',
    'LLM Applications Developer',
    'RAG Developer',
    'LangChain',
    'LangGraph',
    'FastAPI',
    'Next.js',
    'React.js',
    'Google Document AI',
    'Full Stack AI Developer India',
    'Hire AI Engineer',
    'Chhatrapati Sambhajinagar',
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: `${profile.name} — AI Engineer`,
    title: `${profile.name} — AI Engineer | Generative AI & LLM Applications`,
    description: profile.summary,
    images: [
      {
        url: '/images/pravin.jpg',
        width: 800,
        height: 800,
        alt: profile.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — AI Engineer | Generative AI & LLM Applications`,
    description: profile.summary,
    images: ['/images/pravin.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: 'AI Engineer',
      description: profile.summary,
      url: siteUrl,
      image: `${siteUrl}${profile.avatar}`,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chhatrapati Sambhajinagar',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: education.institution,
      },
      worksFor: {
        '@type': 'Organization',
        name: 'Nexintel AI Pvt. Ltd.',
      },
      sameAs: [profile.socials.github, profile.socials.linkedin],
      knowsAbout: [
        'Generative AI',
        'Large Language Models (LLMs)',
        'Retrieval-Augmented Generation (RAG)',
        'AI Agents',
        'Python',
        'FastAPI',
        'Next.js',
        'React.js',
        'Google Document AI',
        'Google Cloud Platform (GCP)',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: `${profile.name} — AI & Full-Stack Engineering`,
      provider: { '@id': `${siteUrl}/#person` },
      areaServed: 'Worldwide',
      serviceType: [
        'Custom RAG & AI Agent Development',
        'Full-Stack AI Web Applications',
        'Document AI & OCR Automation',
      ],
      url: siteUrl,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} Portfolio`,
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-blue-600/15 selection:text-blue-700 dark:selection:bg-blue-400/20 dark:selection:text-blue-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <ScrollProgress />
          <div className="relative min-h-screen flex flex-col overflow-x-clip bg-[#fbfcfe] dark:bg-[#070b14] text-slate-900 dark:text-slate-100">
            <div className="pointer-events-none fixed inset-x-0 top-0 h-[520px] modern-hero-glow modern-dots [mask-image:linear-gradient(to_bottom,white,transparent)] z-0" />
            <Header />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

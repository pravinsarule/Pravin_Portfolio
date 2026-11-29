import React from 'react';
import ResumeSection from '../../components/ResumeSection';

export const metadata = {
  title: 'Resume',
  description:
    'View or download Pravin Sarule’s latest AI Engineer resume — covering RAG workflows, AI agents, FastAPI, Node.js, Next.js, and GCP.',
  alternates: {
    canonical: '/resume',
  },
};

export default function ResumePage() {
  return <ResumeSection standalone />;
}


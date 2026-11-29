import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { education, engineeringPillars, profile } from '../../data/portfolioData';
import { HoverCard, Reveal, SectionHeader } from '../../components/MotionPrimitives';
import Skills from '../../components/Skills';
import Experience from '../../components/Experiance';

export const metadata = {
  title: 'About',
  description:
    'Learn about Pravin Sarule — AI Engineer with experience in Legal AI, RAG workflows, FastAPI, Node.js, React.js, Next.js, and B.Tech in AI & ML.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Candidate Profile"
        title="About Me"
        subtitle="AI Engineer focused on practical generative AI, RAG systems, and resilient full-stack products."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-16">
        <Reveal className="md:col-span-4 flex justify-center">
          <div className="w-48 sm:w-56 md:w-64 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-xl shadow-blue-950/10">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={280}
              height={280}
              className="w-full aspect-square object-cover rounded-full"
            />
          </div>
        </Reveal>

        <Reveal delay={0.06} className="md:col-span-8 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              {profile.name}
            </h2>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
              {profile.role}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2">
              <MapPin className="w-3.5 h-3.5" />
              {profile.location}
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>{profile.summary}</p>
            <p>
              Currently at{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                Nexintel AI Pvt. Ltd.
              </strong>
              , I build AI-powered legal applications for advocates—combining Python/FastAPI and
              Node.js microservices with React and Next.js interfaces, backed by RAG pipelines,
              embeddings, Google Document AI, and Google Cloud deployment.
            </p>
            <p>
              Previously, as a Software Engineer Intern at{' '}
              <strong className="text-slate-900 dark:text-slate-100">Multifly Travels</strong>, I
              worked on a flight ticket booking engine integrating Amadeus GDS APIs with Node.js,
              React.js, PostgreSQL, and MongoDB.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              download={profile.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold hover:opacity-95 transition-all shadow-md shadow-blue-600/20"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:border-blue-500 transition-colors"
            >
              Schedule Interview
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Engineering Pillars */}
      <div className="py-12 border-t border-slate-200/80 dark:border-slate-800/80">
        <SectionHeader
          eyebrow="How I Engineer"
          title="Production Engineering Standards"
          subtitle="What hiring managers and engineering teams can expect from day one."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {engineeringPillars.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <HoverCard className="p-5 h-full">
                <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 mb-3" />
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-slate-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Experience */}
      <Experience />

      {/* Education */}
      <div className="py-12 border-t border-slate-200/80 dark:border-slate-800/80">
        <SectionHeader eyebrow="Academic Background" title="Education" />
        <Reveal>
          <HoverCard className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-50">
                  {education.degree}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {education.institution}
                </p>
              </div>
            </div>
            <div className="sm:text-right shrink-0">
              <p className="font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {education.period}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                CGPA: {education.cgpa}
              </p>
            </div>
          </HoverCard>
        </Reveal>
      </div>

      <Skills />
    </div>
  );
}

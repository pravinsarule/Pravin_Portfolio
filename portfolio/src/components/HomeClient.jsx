'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  coreCompetencies,
  education,
  engineeringPillars,
  faqs,
  heroHighlights,
  profile,
  projects,
} from '../data/portfolioData';
import { HoverCard, Reveal, SectionHeader } from './MotionPrimitives';
import Skills from './Skills';
import Experience from './Experiance';
import ResumeSection from './ResumeSection';

const competencyIcons = {
  'rag-agents': Bot,
  'doc-ai': FileText,
  'ai-webapps': Layers,
};

export default function HomeClient() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* HERO */}
      <section className="py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Recruiter-First Candidate Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                {profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-medium">
                {profile.name} · {profile.role}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]">
                AI Engineer building{' '}
                <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 dark:from-blue-400 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  production RAG, Agentic &amp; LLM
                </span>{' '}
                systems.
              </h1>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {profile.summary}
            </p>

            {/* Recruiter Primary Actions */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold hover:opacity-95 transition-all shadow-md shadow-blue-600/20"
              >
                <FileText className="w-4 h-4" />
                View Resume
              </Link>

              <a
                href={profile.resume}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-blue-500 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Schedule Interview
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Direct Recruiter Links */}
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>github.com/pravinsarule</span>
              </a>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{profile.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Circular Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-600/20 via-sky-400/15 to-indigo-500/20 blur-xl"
                aria-hidden="true"
              />
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative w-44 sm:w-56 md:w-64 lg:w-72 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-xl shadow-blue-950/10"
              >
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={320}
                  height={320}
                  priority
                  className="w-full aspect-square object-cover rounded-full"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* At-a-Glance Candidate Snapshot */}
        <Reveal delay={0.12} className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {heroHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/65 backdrop-blur-sm px-4 py-3.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 mt-0.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CORE ENGINEERING COMPETENCIES */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="AI & Full-Stack Engineering Depth"
          subtitle="Proven hands-on expertise across Generative AI architectures, document pipelines, and scalable web microservices."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreCompetencies.map((item, idx) => {
            const Icon = competencyIcons[item.id] || Bot;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <HoverCard className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{item.number}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </HoverCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE */}
      <Experience />

      {/* SELECTED PRODUCTION PROJECTS */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/90 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-blue-300 mb-3">
              Production Impact
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Selected Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Live AI platforms and applied machine learning systems shipped to real users.
            </p>
          </div>
          <Link
            href="/project"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <HoverCard className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-5">
                    Impact:{' '}
                    <span className="text-slate-600 dark:text-slate-400 font-normal">
                      {project.impact}
                    </span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ENGINEERING APPROACH */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80">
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
      </section>

      {/* TECHNICAL SKILLS */}
      <Skills />

      {/* EDUCATION */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80">
        <SectionHeader eyebrow="Academic Background" title="Education" />
        <Reveal>
          <HoverCard className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
      </section>

      {/* ON-SITE RESUME SECTION */}
      <ResumeSection />

      {/* RECRUITER FAQ */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80">
        <SectionHeader
          eyebrow="Recruiter Quick Info"
          title="Frequently Asked Questions"
          subtitle="Key details for technical recruiters and hiring managers."
        />
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Reveal key={faq.question} delay={idx * 0.04}>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/65 backdrop-blur-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CLOSING RECRUITER CTA */}
      <section className="py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-900/90 text-white p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div
              className="pointer-events-none absolute -top-24 right-0 w-72 h-72 rounded-full bg-blue-600/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Hiring for an AI Engineer or Full-Stack AI role?
              </h2>
              <p className="text-sm text-slate-300 mt-1.5">
                Reach out directly at{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-sky-400 hover:underline break-all"
                >
                  {profile.email}
                </a>{' '}
                or <span className="text-slate-100 font-medium">{profile.phone}</span> to schedule
                an interview.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={profile.resume}
                download={profile.resumeFilename}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold hover:opacity-95 transition-all shadow-md shadow-blue-600/25"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 text-slate-200 text-sm font-semibold hover:border-slate-500 transition-colors"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

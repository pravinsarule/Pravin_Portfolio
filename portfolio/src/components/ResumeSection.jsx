'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Eye } from 'lucide-react';
import {
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

export default function ResumeSection({ standalone = false }) {
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' | 'structured'

  const resumeProjects = projects.filter((p) => p.id === 'jurinex' || p.id === 'classmate');

  return (
    <section
      id="resume"
      className={
        standalone
          ? 'max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20'
          : 'py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80'
      }
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <SectionHeader
          eyebrow="Curriculum Vitae"
          title="Resume"
          subtitle="View my resume PDF directly on-site, open it in a new tab, or download it."
        />

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:mb-10">
          {/* Mode Switcher */}
          <div className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'pdf'
                  ? 'text-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {viewMode === 'pdf' && (
                <motion.span
                  layoutId="resume-mode-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-slate-100"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                PDF View
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('structured')}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'structured'
                  ? 'text-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {viewMode === 'structured' && (
                <motion.span
                  layoutId="resume-mode-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-slate-100"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Web View
              </span>
            </button>
          </div>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open PDF
          </a>

          <a
            href={profile.resume}
            download={profile.resumeFilename}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-xs font-semibold hover:opacity-95 transition-all shadow-sm shadow-blue-600/20"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      <Reveal>
        {viewMode === 'pdf' ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <iframe
              src={`${profile.resume}#view=FitH`}
              title="Pravin Sarule Resume PDF"
              className="w-full h-[78vh] min-h-[560px] bg-slate-100 dark:bg-slate-950"
            />
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-slate-900/80 shadow-sm p-6 sm:p-10 space-y-8">
            <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {profile.name}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                  {profile.role}
                </p>
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-0.5 sm:text-right">
                <p>{profile.location}</p>
                <p>
                  {profile.phone} ·{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {profile.email}
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Professional Summary
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {profile.summary}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
                Technical Skills
              </h4>
              <div className="space-y-2 text-sm">
                {skillGroups.map((group) => (
                  <p key={group.category} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-slate-100">{group.category}:</strong>{' '}
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
                Experience
              </h4>
              <div className="space-y-5">
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <p className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                        {exp.role} ·{' '}
                        <span className="text-blue-600 dark:text-blue-400 font-semibold">
                          {exp.company}
                        </span>
                      </p>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
                Selected Production Projects
              </h4>
              <div className="space-y-4">
                {resumeProjects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-50">
                        {proj.title} —{' '}
                        <span className="font-medium text-slate-600 dark:text-slate-400">
                          {proj.subtitle}
                        </span>
                      </p>
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {proj.linkLabel}
                      </a>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {proj.description}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                      Tech: {proj.tech.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Education
              </h4>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-50">{education.degree}</p>
                  <p className="text-slate-600 dark:text-slate-300">{education.institution}</p>
                </div>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 sm:text-right">
                  {education.period} · CGPA: {education.cgpa}
                </p>
              </div>
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
}

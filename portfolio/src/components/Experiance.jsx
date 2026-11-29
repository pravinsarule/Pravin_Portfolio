'use client';

import React from 'react';
import { experiences } from '../data/portfolioData';
import { HoverCard, Reveal, SectionHeader } from './MotionPrimitives';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <SectionHeader
        eyebrow="Work History"
        title="Experience"
        subtitle="Building production AI workflows, RAG pipelines, and full-stack web applications."
      />

      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-[7px] sm:before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-blue-600 before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
        {experiences.map((exp, idx) => (
          <Reveal key={exp.id} delay={idx * 0.06}>
            <div className="relative">
              <span
                className={`absolute -left-[25px] sm:-left-[29px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                  idx === 0
                    ? 'bg-blue-600 border-blue-200 dark:border-slate-950 shadow-[0_0_0_4px_rgba(37,99,235,0.18)]'
                    : 'bg-slate-300 dark:bg-slate-700 border-white dark:border-slate-950'
                }`}
              />
              <HoverCard className="p-6 sm:p-7">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                  <div className="md:col-span-4 space-y-1.5">
                    <p className="font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </p>
                    <span className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60">
                      {exp.type}
                    </span>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5 mb-4">
                      {exp.company}
                    </p>

                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md font-mono text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </HoverCard>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

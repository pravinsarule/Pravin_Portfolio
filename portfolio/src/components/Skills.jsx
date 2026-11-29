'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillGroups } from '../data/portfolioData';
import { HoverCard, SectionHeader } from './MotionPrimitives';

export default function Skills() {
  const [selected, setSelected] = useState('All');

  const categories = ['All', ...skillGroups.map((g) => g.category)];
  const visibleGroups =
    selected === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.category === selected);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Tools & Architecture"
          subtitle="Production-tested languages, generative AI frameworks, backend services, and cloud infrastructure."
        />

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm self-start lg:mb-10">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-white dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-slate-100"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group) => (
            <motion.div
              layout
              key={group.category}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
            >
              <HoverCard className="h-full p-5 sm:p-6">
                <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3.5">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.05, y: -1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className="px-2.5 py-1 rounded-lg text-xs sm:text-[13px] font-medium bg-slate-100/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70 hover:border-blue-500/40 transition-colors"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </HoverCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

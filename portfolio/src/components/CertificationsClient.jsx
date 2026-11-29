'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { HoverCard, Reveal, SectionHeader } from './MotionPrimitives';

export default function CertificationsClient() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Verified Credentials"
        title="Certifications"
        subtitle="Verified credentials across software engineering, Python for AI, problem solving, and web development."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, idx) => (
          <Reveal key={cert.id} delay={idx * 0.04}>
            <HoverCard className="overflow-hidden flex flex-col h-full">
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer focus:outline-none"
              >
                <Image
                  src={cert.img}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {cert.issuer}
                  </p>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-slate-50 mt-0.5">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                  >
                    Preview
                  </button>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Verify
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </HoverCard>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-50">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-slate-500">{selectedCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 bg-slate-100 dark:bg-slate-900 flex justify-center">
                <Image
                  src={selectedCert.img}
                  alt={selectedCert.title}
                  width={900}
                  height={650}
                  className="max-h-[65vh] w-auto object-contain rounded-lg"
                />
              </div>
              <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                >
                  Open Original Certificate
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


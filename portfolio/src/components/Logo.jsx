'use client';

import React from 'react';

export default function Logo({ className = '', compact = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Stylized P + </> + Orbiting Swoosh Mark */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="psLogoGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2FF" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="psSwooshGrad" x1="4" y1="48" x2="60" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2FF" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Main P Shape */}
        <path
          d="M16 10H36C45.9411 10 54 17.6112 54 27C54 36.3888 45.9411 44 36 44H26V54H16V10Z"
          fill="url(#psLogoGrad)"
        />

        {/* Inner Dark Cutout */}
        <rect x="24" y="18" width="16" height="16" rx="4" fill="#0B1120" />

        {/* </> Code Symbol */}
        <path
          d="M28.5 23L25.8 26L28.5 29M35.5 23L38.2 26L35.5 29M33.2 21.8L30.8 30.2"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Orbiting Swoosh */}
        <path
          d="M8 46C15 51 39 42 54 25C57.5 21 57 16 51 15"
          stroke="url(#psSwooshGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.95"
        />
      </svg>

      {/* ps.dev Wordmark */}
      {!compact && (
        <span className="font-display font-bold text-xl sm:text-[1.35rem] tracking-tight leading-none">
          <span className="text-slate-900 dark:text-white">ps</span>
          <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 dark:from-cyan-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
            .dev
          </span>
        </span>
      )}
    </span>
  );
}


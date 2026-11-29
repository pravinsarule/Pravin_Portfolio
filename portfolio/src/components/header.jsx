'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon, FileText, ArrowUpRight, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { profile } from '../data/portfolioData';
import Logo from './Logo';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/project' },
  { label: 'Certifications', path: '/certification' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isRouteActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname === path;
  };

  return (
    <header className="sticky top-4 inset-x-0 z-50 px-4 sm:px-6">
      <div
        className={`max-w-6xl mx-auto border transition-all duration-300 ${
          isOpen ? 'rounded-3xl' : 'rounded-full'
        } ${
          scrolled
            ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-slate-300/80 dark:border-slate-700/80 shadow-lg shadow-slate-900/5'
            : 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-slate-200/90 dark:border-slate-800/90 shadow-sm'
        }`}
      >
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center hover:opacity-90 transition-opacity"
            aria-label="Pravin Sarule — ps.dev Home"
          >
            <Logo />
          </Link>

          {/* Floating Pill Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1 p-1 rounded-full border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/80"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-slate-100"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/resume"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-blue-500 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </Link>

            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white text-xs font-semibold hover:opacity-95 shadow-sm shadow-blue-600/20 transition-all"
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 rounded-b-2xl"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => {
                  const active = isRouteActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        active
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 flex gap-2">
                  <a
                    href={profile.resume}
                    download={profile.resumeFilename}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                  <Link
                    href="/contact"
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold"
                  >
                    Hire Me
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

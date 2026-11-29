'use client';

import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import { HoverCard, Reveal, SectionHeader } from './MotionPrimitives';

export default function ContactClient() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
      origin: typeof window !== 'undefined' ? window.location.origin : '',
    };

    try {
      // 1. Try Next.js API route first (avoids browser CORS issues completely)
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (apiRes.ok) {
        const apiData = await apiRes.json().catch(() => ({}));
        if (apiData?.status === 'success') {
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          return;
        }
      }

      // 2. Fallback: direct Google Apps Script call using text/plain (no CORS preflight)
      const res = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({ status: 'success' }));
        if (!data?.status || data.status === 'success') {
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          return;
        }
      }

      // Fallback with no-cors + FormData in case Apps Script redirects across origins
      const body = new FormData();
      body.append('name', payload.name);
      body.append('email', payload.email);
      body.append('message', payload.message);
      body.append('submittedAt', payload.submittedAt);
      body.append('origin', payload.origin);

      await fetch(profile.contactEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        body,
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Error submitting form to Google Sheet:', err);
      setStatus('error');
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Recruiter & Hiring Contact"
        title="Contact"
        subtitle="Open to full-time AI Engineer, Generative AI, and LLM Application Developer opportunities. Reach out directly to schedule an interview."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Reveal className="lg:col-span-5 space-y-4">
          <HoverCard className="p-5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.email, 'email')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-600 cursor-pointer shrink-0"
              aria-label="Copy email"
            >
              {copiedField === 'email' ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </HoverCard>

          <HoverCard className="p-5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.phone, 'phone')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-600 cursor-pointer shrink-0"
              aria-label="Copy phone"
            >
              {copiedField === 'phone' ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </HoverCard>

          <HoverCard className="p-5 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-medium text-slate-500">Location</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {profile.location}
              </p>
            </div>
          </HoverCard>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 sm:p-8 shadow-xs">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 mb-1">
              Send a message
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Usually responds within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  placeholder="Tell me about the role, team, or interview schedule..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold text-sm hover:opacity-95 transition disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Message sent! I&apos;ll get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Error submitting the form. Please try emailing directly.</span>
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

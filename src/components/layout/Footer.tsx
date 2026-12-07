"use client";

import React from 'react';
import { useCompany } from '@/context/CompanyContext';
import { ShieldCheck, ArrowUpRight, Terminal, Lock } from 'lucide-react';
import { NavigationTab } from '@/types/company';

export const Footer: React.FC = () => {
  const { setCurrentTab, settings, services, aboutContent } = useCompany();

  const handleNavClick = (tab: NavigationTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canonicalHost = (settings.canonicalOrigin || 'https://thecodexthrill.com').replace(/^https?:\/\//, '');

  return (
    <footer className="bg-[#f0ede6] dark:bg-[#0c0e0e] border-t border-[#dfddd4] dark:border-[#282a29] text-[#68675f] dark:text-[#b4b2aa]">
      {/* Pre-footer Call to Action */}
      <div className="border-b border-[#dfddd4] dark:border-[#282a29] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#dfb15b] animate-ping" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b]">
                Next Release Window Opening
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0]">
              Ready to engineer your next mission-critical system?
            </h3>
            <p className="text-sm text-[#85857e] mt-1 max-w-xl">
              Engage with our senior architecture team. We deliver scalable, tamper-proof web, AI, and cloud software.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNavClick('estimator')}
              className="px-5 py-3 rounded-md bg-[#dfb15b] text-[#080909] text-sm font-semibold hover:bg-[#f4cc82] transition-all shadow-gold-subtle"
            >
              Configure Scope & Estimate
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-3 rounded-md bg-[#151818] border border-[#282a29] text-[#f5f4f0] text-sm font-medium hover:border-[#dfb15b]/50 transition-colors"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8">
                <svg width="32" height="32" viewBox="0 0 96 96" fill="none">
                  <defs>
                    <linearGradient id="footer-gold" x1="19" y1="18" x2="76" y2="80" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F2C777" />
                      <stop offset="1" stopColor="#A96E24" />
                    </linearGradient>
                  </defs>
                  <path d="M12 21h47L46 35H25v40H12V21Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
                  <path d="M53 15h27L58 37v37L44 87V39l9-9V15Z" fill="url(#footer-gold)" />
                  <path d="M62 20h22L67 37l18 20H63L49 42l13-13V20Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
                  <path d="m66 43 8-8m-8 8 8 8m11-16-8 8 8 8" stroke="url(#footer-gold)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-[#171714] dark:text-[#f5f4f0]">
                The<span className="text-[#dfb15b]">Codex</span>Thrill<sup>™</sup>
              </span>
            </div>

            <p className="text-xs font-mono uppercase tracking-widest text-[#85857e]">
              {settings.tagline}
            </p>

            <p className="text-xs text-[#85857e] leading-relaxed max-w-sm">
              {settings.companyName} is a software development platform built with Next.js App Router and Supabase Cloud. Production canonical origin{' '}
              <a href={settings.canonicalOrigin} className="text-[#dfb15b] hover:underline">{canonicalHost}</a>.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[#85857e]">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#151818] border border-[#282a29]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  {aboutContent.offices?.agraTitle || 'Head Office'} · {aboutContent.offices?.mathuraTitle || 'Branch Office'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 1: Services (Dynamically Driven by CMS) */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              {services.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <button onClick={() => handleNavClick('services')} className="hover:text-[#f5f4f0] transition-colors text-left">
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Platform & Governance */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
              Platform & RBAC
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('admin')} className="flex items-center gap-1 hover:text-[#f5f4f0] transition-colors">
                  <Terminal size={12} className="text-[#dfb15b]" />
                  <span>Admin Workspace</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('portal')} className="hover:text-[#f5f4f0] transition-colors">
                  Client Portal
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('verify')} className="hover:text-[#f5f4f0] transition-colors text-[#dfb15b]">
                  Deliverable Verification Portal
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('estimator')} className="hover:text-[#f5f4f0] transition-colors">
                  Project Cost Estimator
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('login')} className="flex items-center gap-1 hover:text-[#f5f4f0] transition-colors">
                  <Lock size={11} />
                  <span>Platform Sign In</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('invite')} className="hover:text-[#f5f4f0] transition-colors">
                  Accept Invitation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
              Trust & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#f5f4f0] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#f5f4f0] transition-colors">
                  Security Policy & MFA
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-[#f5f4f0] transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <a href={`mailto:${settings.securityEmail}`} className="hover:text-[#f5f4f0] transition-colors flex items-center gap-1">
                  <span>Vulnerability Report</span>
                  <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-[#f5f4f0] transition-colors">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#dfddd4] dark:border-[#282a29] flex flex-col sm:flex-row items-center justify-between text-xs text-[#68675f] dark:text-[#85857e] gap-4">
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved. Canonical domain: {canonicalHost}</p>
          <div className="flex items-center gap-6">
            <button onClick={() => handleNavClick('about')} className="hover:text-[#dfb15b]">Privacy Policy</button>
            <button onClick={() => handleNavClick('about')} className="hover:text-[#dfb15b]">Terms of Service</button>
            <button onClick={() => handleNavClick('verify')} className="hover:text-[#dfb15b]">Verification Ledger</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

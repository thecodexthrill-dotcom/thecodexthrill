"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { Briefcase, GraduationCap, ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';

export const CareersPage: React.FC = () => {
  const { showToast } = useCompany();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');

  const openRoles = [
    {
      id: 'job-1',
      title: 'Senior Full-Stack Architect (React & Node.js)',
      type: 'Full-Time / Remote',
      experience: '4 - 7 Years',
      location: 'India / Remote',
      tags: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Docker', 'System Design']
    },
    {
      id: 'job-2',
      title: 'Generative AI & Agentic Workflow Engineer',
      type: 'Full-Time / Hybrid',
      experience: '2 - 5 Years',
      location: 'India / Hybrid & Remote',
      tags: ['Python', 'FastAPI', 'PyTorch', 'LangChain', 'RAG Pipelines']
    },
    {
      id: 'job-3',
      title: 'Senior Mobile Engineer (Flutter / React Native)',
      type: 'Full-Time / Remote',
      experience: '3 - 6 Years',
      location: 'Remote',
      tags: ['Flutter', 'Dart', 'Bloc', 'Offline-First', 'App Store Deploy']
    }
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Application submitted for ${selectedRole}! Our tech recruiting team will review your GitHub.`);
    setSelectedRole(null);
    setCandidateName('');
    setCandidateEmail('');
    setPortfolioLink('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 uppercase tracking-wide">
          Careers & Academy Sprints
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Build Mission-Critical Software With Us
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          Join our high-velocity engineering collective or participate in our guided production capstone sprints.
        </p>
      </div>

      {/* Internship & Academy Sprints Banner (BharatSkills style) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-900 to-blue-900 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-indigo-700/50">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-indigo-200">
            <GraduationCap className="w-4 h-4" />
            <span>Developer Sprints & Guided Internships</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Practical Software Engineering Mentorship
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed max-w-2xl">
            Inspired by the BharatSkills practical training methodology: learn to build production-grade web systems, code with real GitHub PRs, master modern Next.js and AI integrations, and receive cryptographic credentials upon completion.
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs">
            <span className="flex items-center gap-1.5 text-indigo-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Real-world Capstones</span>
            </span>
            <span className="flex items-center gap-1.5 text-indigo-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Senior Code Reviews</span>
            </span>
            <span className="flex items-center gap-1.5 text-indigo-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Tamper-proof Certificate</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-3">
          <button
            onClick={() => setSelectedRole('Internship: Full-Stack Engineering Sprint')}
            className="w-full py-3.5 rounded-xl bg-white text-indigo-900 font-extrabold text-xs shadow-lg hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
          >
            <span>Apply for Student Sprint</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Open Engineering Positions */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Open Full-Time Engineering Roles
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {openRoles.map((role) => (
            <div
              key={role.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 uppercase">
                    {role.type}
                  </span>
                  <span className="text-xs text-slate-400">{role.location}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {role.title}
                </h4>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {role.tags.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedRole(role.title)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-blue-600 text-white font-bold text-xs transition-colors shrink-0"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 relative">
            <button
              onClick={() => setSelectedRole(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Job Application</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                {selectedRole}
              </h3>
            </div>

            <form onSubmit={handleApply} className="space-y-3.5 pt-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                  placeholder="rahul@example.com"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  GitHub / Portfolio / LinkedIn Profile *
                </label>
                <input
                  type="url"
                  required
                  value={portfolioLink}
                  onChange={(e) => setPortfolioLink(e.target.value)}
                  placeholder="https://github.com/your-username"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

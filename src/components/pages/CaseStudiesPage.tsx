"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { CaseStudyItem } from '@/types/company';
import { 
  Award, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Smartphone, 
  Globe2, 
  Cpu, 
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Clock
} from 'lucide-react';

type ProjectFilter = 'ALL' | 'Web Platform' | 'Mobile App' | 'SaaS Platform' | 'AI Agent System';

export const CaseStudiesPage: React.FC = () => {
  const { caseStudies, setCurrentTab, isSuperAdmin } = useCompany();
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('ALL');

  const filteredProjects = selectedFilter === 'ALL'
    ? caseStudies
    : caseStudies.filter(cs => cs.projectType === selectedFilter);

  const getCategoryIcon = (type?: string) => {
    switch (type) {
      case 'Mobile App': return Smartphone;
      case 'AI Agent System': return Cpu;
      case 'SaaS Platform': return Layers;
      default: return Globe2;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <Award size={14} className="text-[#dfb15b]" />
          <span>PRODUCTION PORTFOLIO & VERIFIED DELIVERIES</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Battle-Tested Engineering Deliveries
        </h1>
        <p className="text-sm sm:text-base text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          Explore real-world web platforms, cross-platform mobile apps, autonomous AI agent pipelines, and high-security SaaS systems engineered and launched by TheCodexThrill.
        </p>
      </div>

      {/* Engineering Stats Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm text-center">
          <span className="text-3xl font-extrabold text-[#dfb15b] font-mono block">180+</span>
          <span className="text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider mt-1 block">Live Systems Deployed</span>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm text-center">
          <span className="text-3xl font-extrabold text-[#dfb15b] font-mono block">99.99%</span>
          <span className="text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider mt-1 block">Guaranteed SLA Uptime</span>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm text-center">
          <span className="text-3xl font-extrabold text-[#dfb15b] font-mono block">100%</span>
          <span className="text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider mt-1 block">Client IP Ownership</span>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm text-center">
          <span className="text-3xl font-extrabold text-[#dfb15b] font-mono block">6 Mo</span>
          <span className="text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider mt-1 block">Active Code Warranty</span>
        </div>
      </div>

      {/* Category Filter Pills & Super Admin Shortcut */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-b border-[#dfddd4] dark:border-[#282a29]">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'Web Platform', 'Mobile App', 'SaaS Platform', 'AI Agent System'] as ProjectFilter[]).map((filter) => {
            const isActive = selectedFilter === filter;
            const count = filter === 'ALL' 
              ? caseStudies.length 
              : caseStudies.filter(c => c.projectType === filter).length;

            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#dfb15b] text-[#080909] font-bold shadow-sm'
                    : 'bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] text-[#5a5953] dark:text-[#b4b2aa] hover:border-[#dfb15b]/40'
                }`}
              >
                <span>{filter === 'ALL' ? 'All Deliveries' : `${filter}s`}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-black/20 text-[#080909]' : 'bg-[#eeece5] dark:bg-[#181b1d] text-[#7d7c75] dark:text-[#85857e]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {isSuperAdmin && (
          <button
            onClick={() => setCurrentTab('admin')}
            className="text-xs font-mono text-[#dfb15b] hover:text-[#f4cc82] flex items-center gap-1 font-semibold"
          >
            <Sparkles size={13} />
            <span>+ Add / Edit in Super Admin CMS</span>
          </button>
        )}
      </div>

      {/* Projects Grid with Rich Previews & Live Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProjects.map((cs: CaseStudyItem) => {
          const CategoryIcon = getCategoryIcon(cs.projectType);

          return (
            <article
              key={cs.id}
              className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl overflow-hidden shadow-sm hover:shadow-gold-subtle hover:border-[#dfb15b]/50 transition-all flex flex-col justify-between group"
            >
              {/* Project Preview Image & Live Badge */}
              <div className="relative w-full h-56 sm:h-64 bg-[#181a1b] overflow-hidden">
                {cs.imageUrl ? (
                  <img
                    src={cs.imageUrl}
                    alt={cs.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#f0ede6] dark:bg-[#141617] text-[#7d7c75]">
                    <CategoryIcon size={48} className="opacity-40" />
                  </div>
                )}
                
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-mono text-[#f5f4f0] font-semibold">
                    <CategoryIcon size={12} className="text-[#dfb15b]" />
                    <span>{cs.projectType || 'Web Platform'}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Verified Production</span>
                  </span>
                </div>

                {/* Bottom Overlay Info on Image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-mono text-[#dfb15b] uppercase font-bold tracking-wider block">
                    {cs.industry} · Client: {cs.client}
                  </span>
                  <h2 className="text-xl font-bold text-white tracking-tight mt-0.5 line-clamp-1">
                    {cs.title}
                  </h2>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                    {cs.summary}
                  </p>

                  {/* Impact Metric Strip */}
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29]">
                    <div>
                      <span className="text-xl font-extrabold text-[#dfb15b] font-mono block">
                        {cs.impactMetric1}
                      </span>
                      <span className="text-[10px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider block mt-0.5">
                        {cs.impactLabel1}
                      </span>
                    </div>
                    <div className="pl-3 border-l border-[#dfddd4] dark:border-[#282a29]">
                      <span className="text-xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono block">
                        {cs.impactMetric2}
                      </span>
                      <span className="text-[10px] font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider block mt-0.5">
                        {cs.impactLabel2}
                      </span>
                    </div>
                  </div>

                  {/* Challenge & Solution Summary */}
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#7d7c75] dark:text-[#85857e] font-bold block">
                        Engineering Challenge:
                      </span>
                      <p className="text-[#5a5953] dark:text-[#b4b2aa] mt-0.5 leading-relaxed line-clamp-2">
                        {cs.challenge}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#dfb15b] font-bold block">
                        TheCodexThrill Solution:
                      </span>
                      <p className="text-[#5a5953] dark:text-[#b4b2aa] mt-0.5 leading-relaxed line-clamp-2">
                        {cs.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer with Tech Stack & CTAs */}
                <div className="pt-4 border-t border-[#dfddd4] dark:border-[#282a29] space-y-4">
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {cs.techStack.map((tech: string, i: number) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons: Visit Live Project & Scope */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {cs.liveUrl ? (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono shadow-sm transition-all"
                      >
                        <span>Visit Live Platform</span>
                        <ExternalLink size={13} className="stroke-[2.5]" />
                      </a>
                    ) : (
                      <button
                        onClick={() => setCurrentTab('verify')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono shadow-sm transition-all"
                      >
                        <span>Verify Ledger</span>
                        <ArrowRight size={13} />
                      </button>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentTab('verify')}
                        className="px-3 py-2 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/40 text-[#171714] dark:text-[#f5f4f0] text-xs font-mono transition-colors"
                      >
                        Verify Ledger
                      </button>
                      <button
                        onClick={() => setCurrentTab('estimator')}
                        className="px-3.5 py-2 rounded-xl bg-[#eeece5] dark:bg-[#181b1d] hover:bg-[#dfddd4] dark:hover:bg-[#202426] text-[#171714] dark:text-[#f5f4f0] text-xs font-mono font-semibold transition-colors flex items-center gap-1"
                      >
                        <span>Estimate Similar</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA Banner */}
      <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
            Looking for Custom Software Engineering?
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171714] dark:text-[#f5f4f0]">
            Ready to Build Your Mission-Critical Platform?
          </h3>
          <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
            Get a fixed-price sprint estimate with transparent milestones, 100% IP ownership, and 6-month active SLA code warranty from our Agra & Mathura engineering hubs.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setCurrentTab('estimator')}
            className="px-6 py-3 rounded-xl bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono shadow-sm flex items-center gap-2"
          >
            <span>Launch Instant Project Estimator</span>
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => setCurrentTab('contact')}
            className="px-6 py-3 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[#171714] dark:text-[#f5f4f0] font-mono text-xs font-semibold hover:border-[#dfb15b]/40"
          >
            Schedule Architect Consultation
          </button>
        </div>
      </div>

    </div>
  );
};

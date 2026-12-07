"use client";

import React from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  Layers, 
  Server, 
  FileCheck,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  ArrowRight,
  Award,
  Globe2,
  Users,
  SlidersHorizontal
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, hero, aboutContent, setCurrentTab, setActiveAdminTab, isSuperAdmin } = useCompany();

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Terminal': return Terminal;
      case 'Cpu': return Cpu;
      case 'Layers': return Layers;
      case 'Server': return Server;
      case 'FileCheck': return FileCheck;
      case 'Award': return Award;
      case 'Users': return Users;
      case 'Globe2': return Globe2;
      default: return ShieldCheck;
    }
  };

  const offices = aboutContent.offices || {};
  const sectionBadge = offices.sectionBadge || 'Strategic Regional Infrastructure';
  const sectionTitle = offices.sectionTitle || 'Regional Engineering Offices';
  const sectionDesc = offices.sectionDesc || '';

  // Agra Head Office values (synchronized with Company Settings CMS)
  const agraBadge = offices.agraBadge || 'GLOBAL HEAD OFFICE';
  const agraTitle = offices.agraTitle || 'Head Office';
  const agraSubtitle = offices.agraSubtitle || '';
  const agraDesc = offices.agraDesc || '';
  const agraAddress = offices.agraAddress || settings.agraAddress || settings.address;
  const agraPhone = offices.agraPhone || settings.phone;
  const agraEmail = offices.agraEmail || settings.email;
  const agraHours = offices.agraHours || settings.workingHours || '';
  const agraTags = offices.agraTags || [];

  // Mathura Branch & AI Lab values (synchronized with Company Settings CMS)
  const mathuraBadge = offices.mathuraBadge || 'REGIONAL BRANCH & AI LAB';
  const mathuraTitle = offices.mathuraTitle || 'Branch Office';
  const mathuraSubtitle = offices.mathuraSubtitle || '';
  const mathuraDesc = offices.mathuraDesc || '';
  const mathuraAddress = offices.mathuraAddress || settings.mathuraAddress || '';
  const mathuraPhone = offices.mathuraPhone || settings.mathuraPhone || settings.phone;
  const mathuraEmail = offices.mathuraEmail || settings.mathuraEmail || settings.email;
  const mathuraHours = offices.mathuraHours || settings.mathuraWorkingHours || '';
  const mathuraTags = offices.mathuraTags || [];

  const highlights = aboutContent.highlights || [];
  const milestones = aboutContent.milestones || [];
  const methodology = aboutContent.methodology || [];
  const ndaCommitments = aboutContent.ndaCommitments || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      
      {/* Header (Driven by Super Admin About CMS) */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <Sparkles size={14} className="text-[#dfb15b]" />
          <span>{aboutContent.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          {aboutContent.headline}
        </h1>
        <p className="text-sm sm:text-base text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          {aboutContent.subheadline || aboutContent.missionStatement}
        </p>
      </div>

      {/* Metrics Row (Dynamically Linked to Hero Stats Database) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {hero.stats.map((st) => (
          <div key={st.id} className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] p-6 rounded-2xl shadow-sm text-center">
            <span className="text-4xl font-extrabold text-[#dfb15b] font-mono block">
              {st.value}{st.suffix}
            </span>
            <span className="text-xs font-mono text-[#7d7c75] dark:text-[#85857e] uppercase tracking-wider mt-1 block">
              {st.label}
            </span>
          </div>
        ))}
      </div>

      {/* SECTION: DUAL OFFICE HUBS (AGRA HEAD OFFICE & MATHURA BRANCH) */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              {sectionBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0]">
              {sectionTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
              {sectionDesc}
            </p>
          </div>

          {isSuperAdmin && (
            <button
              onClick={() => {
                setActiveAdminTab('content');
                setCurrentTab('admin');
              }}
              className="px-4 py-2 rounded-xl bg-[#dfb15b]/15 hover:bg-[#dfb15b]/25 border border-[#dfb15b]/40 text-[#dfb15b] text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-sm shrink-0 self-start sm:self-end"
              title="Manage About Page Office Addresses, Phones, Emails & Hours in Super Admin CMS"
            >
              <SlidersHorizontal size={13} />
              <span>Super Admin: Edit Office &amp; Contact in CMS</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 1: Head Office - Agra */}
          <div className="bg-white dark:bg-[#101212] border-2 border-[#dfb15b]/40 rounded-2xl p-8 shadow-md hover:shadow-gold-subtle transition-all space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#dfb15b] text-[#080909] text-[10px] font-mono font-bold uppercase tracking-wider px-4 py-1 rounded-bl-xl">
              {agraBadge}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Building2 size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">
                  {agraTitle}
                </h3>
                <span className="text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
                  {agraSubtitle}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              {agraDesc}
            </p>

            <div className="space-y-3 pt-2 border-t border-[#dfddd4] dark:border-[#282a29] text-xs font-mono">
              <div className="flex items-start gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <MapPin size={15} className="text-[#dfb15b] shrink-0 mt-0.5" />
                <span>{agraAddress}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Phone size={15} className="text-[#dfb15b] shrink-0" />
                <span>{agraPhone} (Direct Client Advisory)</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Mail size={15} className="text-[#dfb15b] shrink-0" />
                <span className="break-all">{agraEmail}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Clock size={15} className="text-[#dfb15b] shrink-0" />
                <span>{agraHours}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              {agraTags.map((tag, idx) => (
                <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] border border-[#dfb15b]/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Branch Office - Mathura */}
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/50 rounded-2xl p-8 shadow-md transition-all space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#282a29] text-[#dfb15b] text-[10px] font-mono font-bold uppercase tracking-wider px-4 py-1 rounded-bl-xl border-l border-b border-[#dfb15b]/30">
              {mathuraBadge}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Cpu size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">
                  {mathuraTitle}
                </h3>
                <span className="text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
                  {mathuraSubtitle}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              {mathuraDesc}
            </p>

            <div className="space-y-3 pt-2 border-t border-[#dfddd4] dark:border-[#282a29] text-xs font-mono">
              <div className="flex items-start gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <MapPin size={15} className="text-[#dfb15b] shrink-0 mt-0.5" />
                <span>{mathuraAddress}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Phone size={15} className="text-[#dfb15b] shrink-0" />
                <span>{mathuraPhone} (Regional Lab Desk)</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Mail size={15} className="text-[#dfb15b] shrink-0" />
                <span className="break-all">{mathuraEmail}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#5a5953] dark:text-[#b4b2aa]">
                <Clock size={15} className="text-[#dfb15b] shrink-0" />
                <span>{mathuraHours}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              {mathuraTags.map((tag, idx) => (
                <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] border border-[#dfb15b]/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* SECTION: REGIONAL HIGHLIGHTS (CMS MANAGED) */}
      {highlights.length > 0 && (
        <div className="bg-[#f8f7f2] dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-12 space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b]">
              {aboutContent.highlightsBadge || 'Regional Leadership & Global Excellence'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
              {aboutContent.highlightsTitle || 'Why Clients Partner With Us'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((hl) => {
              const IconComponent = getPillarIcon(hl.iconName);
              return (
                <div key={hl.id} className="space-y-2.5 p-4 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29]">
                  <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
                    <IconComponent size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{hl.title}</h4>
                  <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">{hl.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Section: Architecture Pillars */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b]">Our Engineering Philosophy</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
            Built on Rigorous Architectural Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aboutContent.pillars.map((p) => {
            const IconComponent = getPillarIcon(p.iconName);
            return (
              <div 
                key={p.id}
                className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-6 shadow-sm space-y-3 hover:border-[#dfb15b]/50 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                  <IconComponent size={20} />
                </div>
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">{p.title}</h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION: COMPANY GENESIS & MILESTONES (CMS MANAGED) */}
      {milestones.length > 0 && (
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              {aboutContent.milestonesBadge || 'Our Journey & Milestones'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0]">
              {aboutContent.milestonesTitle || `The Evolution of ${settings.companyName}`}
            </h2>
            {aboutContent.milestonesDesc && (
              <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
                {aboutContent.milestonesDesc}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((ms) => (
              <div key={ms.id} className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3 relative overflow-hidden">
                <span className="text-3xl font-extrabold font-mono text-[#dfb15b]">{ms.year}</span>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold block w-fit">{ms.badge}</span>
                  <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{ms.title}</h4>
                  <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: ZERO-TRUST METHODOLOGY (CMS MANAGED) */}
      {methodology.length > 0 && (
        <div className="bg-[#f8f7f2] dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-12 space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b]">
              {aboutContent.methodologyBadge || 'Institutional Code Quality'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
              {aboutContent.methodologyTitle || 'Zero-Trust Engineering Methodology'}
            </h2>
            {aboutContent.methodologyDesc && (
              <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa] mt-1">
                {aboutContent.methodologyDesc}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodology.map((m) => {
              const IconComponent = getPillarIcon(m.iconName);
              return (
                <div key={m.id} className="p-5 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] space-y-2.5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
                    <IconComponent size={20} />
                  </div>
                  <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{m.title}</h4>
                  <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION: CONFIDENTIALITY & MUTUAL NDA COMMITMENT (CMS MANAGED) */}
      {ndaCommitments.length > 0 && (
        <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-10 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#dfddd4] dark:border-[#282a29]">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
                {aboutContent.ndaBadge || 'Institutional Trust'}
              </span>
              <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">
                {aboutContent.ndaTitle || 'Strict Confidentiality & Bilateral NDA Protection'}
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider w-fit">
              {aboutContent.ndaPolicyTag || '100% Zero-Leakage Policy'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
            {ndaCommitments.map((nda) => (
              <div key={nda.id} className="space-y-2">
                <h5 className="font-bold text-[#171714] dark:text-[#f5f4f0] text-sm">{nda.title}</h5>
                <p>{nda.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: LEADERSHIP DIRECTORY (CMS MANAGED) */}
      {aboutContent.leaders.length > 0 && (
        <div className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              Leadership &amp; Architecture Desk
            </span>
            <h2 className="text-2xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
              Executive Engineering Leadership
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutContent.leaders.map((leader) => (
              <div key={leader.id} className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">
                    {leader.badge}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">{leader.name}</h4>
                  <p className="text-xs font-mono text-[#c59836]">{leader.role}</p>
                </div>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">{leader.bio}</p>
                {leader.email && (
                  <a href={`mailto:${leader.email}`} className="text-[11px] font-mono text-[#dfb15b] hover:underline block pt-1">
                    {leader.email}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}


      {/* Section: Compliance & Governance */}
      <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0] pb-4 border-b border-[#dfddd4] dark:border-[#282a29]">
          Platform Security, Compliance & Governance Specifications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aboutContent.compliance.map((c) => (
            <div key={c.id} className="p-4 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{c.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold uppercase">{c.status}</span>
              </div>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa]">{c.detail}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#dfddd4] dark:border-[#282a29] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
            Official enterprise inquiries: <a href={`mailto:${settings.email}`} className="text-[#dfb15b] hover:underline">{settings.email}</a>
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentTab('contact')}
              className="px-4 py-2 bg-[#eeece5] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/40 text-[#171714] dark:text-[#f5f4f0] font-semibold text-xs rounded-xl font-mono"
            >
              Contact Offices
            </button>
            <button
              onClick={() => setCurrentTab('estimator')}
              className="px-5 py-2.5 bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs rounded-xl font-mono shadow-sm flex items-center gap-1.5"
            >
              <span>Instant Project Estimator</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

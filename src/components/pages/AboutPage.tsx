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
      default: return ShieldCheck;
    }
  };

  const offices = aboutContent.offices || {};
  const sectionBadge = offices.sectionBadge || 'Strategic Regional Infrastructure';
  const sectionTitle = offices.sectionTitle || 'Our Offices: Agra Head Office & Mathura Branch';
  const sectionDesc = offices.sectionDesc || 'Serving clients with direct in-person availability and dedicated engineering desks across two premier hubs in Uttar Pradesh.';

  // Agra Head Office values
  const agraBadge = offices.agraBadge || 'GLOBAL HEAD OFFICE';
  const agraTitle = offices.agraTitle || 'Head Office — Agra';
  const agraSubtitle = offices.agraSubtitle || 'Corporate Headquarters & Enterprise Architecture Center';
  const agraDesc = offices.agraDesc || 'Located in the commercial nerve center of Agra, our Head Office directs enterprise architecture, large-scale full-stack development, cloud security governance, and domestic & international client partnerships.';
  const agraAddress = offices.agraAddress || settings.agraAddress || settings.address;
  const agraPhone = offices.agraPhone || settings.phone;
  const agraEmail = offices.agraEmail || settings.email;
  const agraHours = offices.agraHours || settings.workingHours || 'Mon – Sat: 9:30 AM – 7:30 PM IST';
  const agraTags = offices.agraTags || ['Enterprise Cloud Systems', 'Large-Scale Web Platforms', 'Executive Strategy & SLA'];

  // Mathura Branch & AI Lab values
  const mathuraBadge = offices.mathuraBadge || 'REGIONAL BRANCH & AI LAB';
  const mathuraTitle = offices.mathuraTitle || 'Branch Office — Mathura';
  const mathuraSubtitle = offices.mathuraSubtitle || 'High-Tech Product Development & AI Innovation Lab';
  const mathuraDesc = offices.mathuraDesc || 'Situated in the vibrant cultural & tech corridor of Mathura, our branch office serves as our specialized innovation lab for autonomous AI agents, mobile applications, modern frontend experiences, and rapid agile development sprints.';
  const mathuraAddress = offices.mathuraAddress || settings.mathuraAddress || 'Krishna Nagar Tech Corridor, Mathura, Uttar Pradesh 281001, India';
  const mathuraPhone = offices.mathuraPhone || settings.mathuraPhone || settings.phone;
  const mathuraEmail = offices.mathuraEmail || settings.mathuraEmail || 'mathura.office@thecodexthrill.com';
  const mathuraHours = offices.mathuraHours || settings.mathuraWorkingHours || 'Mon – Sat: 10:00 AM – 7:00 PM IST';
  const mathuraTags = offices.mathuraTags || ['Autonomous AI Workflows', 'Mobile Apps (iOS & Android)', 'Agile Product Sprints'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <Sparkles size={14} className="text-[#dfb15b]" />
          <span>AGRA & MATHURA'S PREMIER SOFTWARE & IT COMPANY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Agra & Mathura's #1 Software Development & IT Solutions Company
        </h1>
        <p className="text-sm sm:text-base text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          Headquartered in Agra with our state-of-the-art Innovation Lab in Mathura, TheCodexThrill architects mission-critical digital systems, modern web platforms, mobile apps, and autonomous AI agents for forward-thinking enterprises across India and worldwide.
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

      {/* SECTION: WHY THECODEXTHRILL IS #1 IN AGRA & MATHURA */}
      <div className="bg-[#f8f7f2] dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-12 space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b]">
            Regional Leadership & Global Excellence
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
            Why We Are Agra & Mathura's Most Trusted IT Partner
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2.5 p-4 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29]">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <Award size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Silicon Valley-Grade Code</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              We bring global engineering practices (React 19, Next.js, TypeScript, scalable cloud microservices) directly to our clients.
            </p>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29]">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <Users size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Local Face-to-Face Trust</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              Meet our architects in Agra or Mathura. Enjoy transparent communication without the friction of remote-only agencies.
            </p>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29]">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <ShieldCheck size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">6-Month Active Code Warranty</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              Every deliverable is backed by our signature 6-month SLA warranty covering bug fixes and maintenance at zero extra cost.
            </p>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29]">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <Globe2 size={18} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Proven Global Track Record</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              180+ successful systems deployed across India, the United States, Europe, and UAE with 99.99% uptime reliability.
            </p>
          </div>
        </div>
      </div>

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

      {/* SECTION: COMPANY GENESIS & MILESTONES (2022 - 2026) */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
            Our Journey &amp; Milestones
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0]">
            The Evolution of TheCodexThrill
          </h2>
          <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
            From our founding roots in Agra to an advanced dual-hub software engineering studio serving clients across India and globally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3 relative overflow-hidden">
            <span className="text-3xl font-extrabold font-mono text-[#dfb15b]">2022</span>
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold block w-fit">GENESIS IN AGRA</span>
              <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Foundation &amp; Architecture Core</h4>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Founded in Agra with the explicit goal of bringing Silicon Valley software engineering standards and zero-trust database design to North India.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3 relative overflow-hidden">
            <span className="text-3xl font-extrabold font-mono text-[#dfb15b]">2023</span>
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold block w-fit">REGIONAL EXPANSION</span>
              <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Mathura AI Innovation Lab</h4>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Inaugurated our specialized AI and mobile lab in Mathura, pioneering autonomous agent workflows, cross-platform mobile apps, and rapid agile sprints.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3 relative overflow-hidden">
            <span className="text-3xl font-extrabold font-mono text-[#dfb15b]">2024</span>
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold block w-fit">GLOBAL SCALE</span>
              <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">International Delivery Pods</h4>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Expanded delivery pods to engineer mission-critical fintech, maritime telemetry, and telemedicine clouds for clients in the US, Europe, and UAE.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm space-y-3 relative overflow-hidden">
            <span className="text-3xl font-extrabold font-mono text-[#dfb15b]">2025–26</span>
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold block w-fit">PREMIER LEADERSHIP</span>
              <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">180+ Systems &amp; 0 Breaches</h4>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Crossed 180+ verified production deployments with 99.99% uptime, recognized as Agra &amp; Mathura's #1 premier IT and software development enterprise.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: ZERO-TRUST METHODOLOGY & CODE STANDARDS */}
      <div className="bg-[#f8f7f2] dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-12 space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b]">
            Institutional Code Quality
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
            Our Zero-Trust Engineering Methodology
          </h2>
          <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa] mt-1">
            Every line of code crafted at TheCodexThrill conforms to stringent enterprise architecture standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <ShieldCheck size={20} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">PostgreSQL Row-Level Security (RLS)</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              We enforce multi-tenant isolation at the database kernel level. Application-level flaws can never lead to unauthorized data crossover between enterprise accounts.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <FileCheck size={20} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Cryptographic Deliverable Ledgers</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              Every production deliverable is hashed with SHA-256 and recorded into our cryptographic verification registry, allowing instant verification of authentic code sign-offs.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-[#dfb15b]/10 flex items-center justify-center text-[#dfb15b]">
              <Terminal size={20} />
            </div>
            <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">Deterministic Automated CI/CD</h4>
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              Automated linting, strict TypeScript checks, branch preview deployments, and end-to-end integration tests execute on every commit before merging to production.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION: STRICT CONFIDENTIALITY & MUTUAL NDA COMMITMENT */}
      <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 lg:p-10 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#dfddd4] dark:border-[#282a29]">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              Institutional Trust
            </span>
            <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">
              Strict Confidentiality &amp; Bilateral NDA Protection
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider w-fit">
            100% Zero-Leakage Policy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          <div className="space-y-2">
            <h5 className="font-bold text-[#171714] dark:text-[#f5f4f0] text-sm">Mutual Non-Disclosure Agreement (NDA)</h5>
            <p>
              Before any architectural scoping begins, we execute a legally binding bilateral NDA protecting your proprietary intellectual property, trade secrets, and algorithms.
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-[#171714] dark:text-[#f5f4f0] text-sm">Air-Gapped Development Sandboxes</h5>
            <p>
              Client source code and test databases live in dedicated, isolated virtual private environments with encrypted keys and zero third-party telemetry leakage.
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-[#171714] dark:text-[#f5f4f0] text-sm">Complete Intellectual Property Transfer</h5>
            <p>
              Upon sprint sign-off, 100% of the repository ownership, copyright, commit history, and deployment infrastructure keys are transferred directly to your organization.
            </p>
          </div>
        </div>
      </div>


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

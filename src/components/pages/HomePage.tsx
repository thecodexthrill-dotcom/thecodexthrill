"use client";

import React, { useState, useEffect } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  CompanyServiceItem, 
  CaseStudyItem, 
  TechStackItem, 
  TestimonialItem,
  HeroSlide
} from '@/types/company';
import { 
  ArrowRight, 
  ArrowUpRight, 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  Globe, 
  Server, 
  CheckCircle2, 
  Layers, 
  Zap, 
  Sparkles,
  Lock,
  Code2,
  FileCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  Film,
  ExternalLink,
  HelpCircle,
  Smartphone,
  Building2,
  MapPin,
  CreditCard,
  Activity,
  Truck,
  ShoppingBag
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { 
    hero, 
    heroSlides, 
    services, 
    caseStudies, 
    techStack, 
    testimonials, 
    setCurrentTab,
    setActiveAdminTab,
    isSuperAdmin 
  } = useCompany();

  const [mounted, setMounted] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<'architecture' | 'telemetry' | 'verification' | 'slides'>('architecture');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSlideHovered, setIsSlideHovered] = useState(false);
  const [selectedTechCategory, setSelectedTechCategory] = useState<string>('All');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fallbackSlides: HeroSlide[] = [
    {
      id: 'slide-fb-1',
      title: 'TheCodexThrill Engineering Studio',
      subtitle: 'Agra Head Office & Mathura Branch Pods · Dual-Hub IT Delivery',
      status: 'published',
      order: 1,
      mediaUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 'slide-fb-2',
      title: 'High-Concurrency Distributed Cloud Architecture',
      subtitle: 'Sub-20ms edge latency, Kubernetes clusters & multi-region failover',
      status: 'published',
      order: 2,
      mediaUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 'slide-fb-3',
      title: 'Autonomous AI Agents & Multi-Model Inference Mesh',
      subtitle: 'Gemini 3.8 Live, agentic tool workflows, RAG & vector ledgers',
      status: 'published',
      order: 3,
      mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80'
    },
    {
      id: 'slide-fb-4',
      title: 'Zero-Trust Multi-Tenant Database & Cryptographic Verification',
      subtitle: 'PostgreSQL Row-Level Security with tamper-proof sign-off ledgers',
      status: 'published',
      order: 4,
      mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80'
    }
  ];

  const rawSlides = (heroSlides && heroSlides.length > 0) ? heroSlides : fallbackSlides;
  const publishedSlides = rawSlides.filter(s => s.status === 'published');
  const activeSlides = publishedSlides.length > 0 ? publishedSlides : rawSlides;
  const currentActiveSlide = activeSlides[activeSlideIndex] || activeSlides[0];

  // Auto-slide effect when not hovered
  useEffect(() => {
    if (isSlideHovered || activeSlides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev < activeSlides.length - 1 ? prev + 1 : 0));
    }, 5500);
    return () => clearInterval(interval);
  }, [isSlideHovered, activeSlides.length]);

  const currentSlide = currentActiveSlide;

  const primaryTitle = hero.primaryTitle || `${hero.mainTitleStart} ${hero.highlightedWord} ${hero.mainTitleEnd}`;
  const leadParagraph = hero.leadParagraph || hero.subTitle;
  const primaryCtaLabel = hero.primaryCtaLabel || hero.primaryCtaText;
  const secondaryCtaLabel = hero.secondaryCtaLabel || hero.secondaryCtaText;

  const handlePrimaryCta = () => {
    if (hero.primaryCtaUrl) {
      if (hero.primaryCtaUrl.startsWith('http')) {
        window.open(hero.primaryCtaUrl, '_blank');
        return;
      }
      const cleanTab = hero.primaryCtaUrl.replace('/', '').toLowerCase();
      if (cleanTab) {
        setCurrentTab(cleanTab as any);
        return;
      }
    }
    setCurrentTab(hero.primaryCtaTab || 'contact');
  };

  const handleSecondaryCta = () => {
    if (hero.secondaryCtaUrl) {
      if (hero.secondaryCtaUrl.startsWith('http')) {
        window.open(hero.secondaryCtaUrl, '_blank');
        return;
      }
      const cleanTab = hero.secondaryCtaUrl.replace('/', '').toLowerCase();
      if (cleanTab) {
        setCurrentTab(cleanTab as any);
        return;
      }
    }
    setCurrentTab(hero.secondaryCtaTab || 'services');
  };

  const techCategories = ['All', 'Frontend', 'Backend', 'AI / Agents', 'Cloud & DevOps', 'Database'];

  const filteredTech = selectedTechCategory === 'All' 
    ? techStack 
    : techStack.filter((t: TechStackItem) => t.category === selectedTechCategory);

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* SECTION 1: HERO & ARCHITECTURE CONSOLE (TWO-COLUMN) */}
      <section className="relative pt-12 md:pt-20 px-4 sm:px-6 lg:px-8">
        {/* Subtle Ambient Background Grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#282a2915_1px,transparent_1px),linear-gradient(to_bottom,#282a2915_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eeece5] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#dfb15b]/30 text-xs font-mono text-[#8c6d23] dark:text-[#dfb15b] font-semibold">
              <Sparkles size={13} className="text-[#c59836] dark:text-[#dfb15b]" />
              <span>{hero.badgeText}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#171714] dark:text-[#f5f4f0] leading-[1.12]">
              {primaryTitle.includes(hero.highlightedWord) ? (
                <>
                  {primaryTitle.split(hero.highlightedWord)[0]}
                  <span className="gold-text-gradient">{hero.highlightedWord}</span>
                  {primaryTitle.split(hero.highlightedWord)[1]}
                </>
              ) : (
                primaryTitle
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#68675f] dark:text-[#b4b2aa] max-w-2xl leading-relaxed">
              {leadParagraph}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={handlePrimaryCta}
                className="px-6 py-3.5 rounded-lg bg-[#dfb15b] text-[#080909] font-bold text-sm hover:bg-[#f4cc82] transition-all flex items-center gap-2 shadow-gold-subtle group"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleSecondaryCta}
                className="px-6 py-3.5 rounded-lg bg-[#eeece5] dark:bg-[#151818] border border-[#c7c3b7] dark:border-[#282a29] text-sm font-semibold text-[#171714] dark:text-[#f5f4f0] hover:border-[#dfb15b]/50 transition-colors flex items-center gap-2"
              >
                <FileCheck size={16} className="text-[#dfb15b]" />
                <span>{secondaryCtaLabel}</span>
              </button>
            </div>

            {/* Invariant Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-mono text-[#85857e]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#dfb15b]" />
                <span>Zero-Trust Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock size={14} className="text-[#dfb15b]" />
                <span>Mandatory MFA & AAL2</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-[#dfb15b]" />
                <span>Tamper-Proof Git Commit Hashes</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Engineering Architecture Console */}
          <div className="lg:col-span-5">
            <div className="bg-[#0c0e0e] border border-[#282a29] rounded-xl shadow-console overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#131616] border-b border-[#282a29]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-[#b4b2aa]">tct-core-v2.6 // console</span>
                </div>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Online 99.99%
                </span>
              </div>

              {/* Console Tabs */}
              <div className="flex border-b border-[#282a29] bg-[#0c0e0e] overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setActiveConsoleTab('architecture')}
                  className={`flex-1 min-w-[100px] py-2 text-xs font-mono text-center transition-colors whitespace-nowrap px-2 ${
                    activeConsoleTab === 'architecture'
                      ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] bg-[#dfb15b]/5'
                      : 'text-[#85857e] hover:text-[#b4b2aa]'
                  }`}
                >
                  Architecture.ts
                </button>
                <button
                  onClick={() => setActiveConsoleTab('telemetry')}
                  className={`flex-1 min-w-[100px] py-2 text-xs font-mono text-center transition-colors whitespace-nowrap px-2 ${
                    activeConsoleTab === 'telemetry'
                      ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] bg-[#dfb15b]/5'
                      : 'text-[#85857e] hover:text-[#b4b2aa]'
                  }`}
                >
                  Telemetry.json
                </button>
                <button
                  onClick={() => setActiveConsoleTab('verification')}
                  className={`flex-1 min-w-[100px] py-2 text-xs font-mono text-center transition-colors whitespace-nowrap px-2 ${
                    activeConsoleTab === 'verification'
                      ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] bg-[#dfb15b]/5'
                      : 'text-[#85857e] hover:text-[#b4b2aa]'
                  }`}
                >
                  Verification.log
                </button>
                <button
                  onClick={() => setActiveConsoleTab('slides')}
                  className={`flex-1 min-w-[100px] py-2 text-xs font-mono text-center transition-colors whitespace-nowrap px-2 ${
                    activeConsoleTab === 'slides'
                      ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] bg-[#dfb15b]/5'
                      : 'text-[#85857e] hover:text-[#b4b2aa]'
                  }`}
                >
                  Showcase.view
                </button>
              </div>

              {/* Console Body Content */}
              <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed text-[#b4b2aa] min-h-[260px] sm:min-h-[280px] overflow-x-auto">
                {activeConsoleTab === 'architecture' && (
                  <div className="space-y-1.5 text-[11px]">
                    <p className="text-[#85857e]">// TheCodexThrill Modular Monolith Stack</p>
                    <p><span className="text-purple-400">export const</span> <span className="text-[#dfb15b]">PlatformSpec</span> = &#123;</p>
                    <p className="pl-4">canonicalOrigin: <span className="text-emerald-400">"https://thecodexthrill.com"</span>,</p>
                    <p className="pl-4">framework: <span className="text-emerald-400">"Next.js 15 (App Router)"</span>,</p>
                    <p className="pl-4">frontendEngine: <span className="text-emerald-400">"React 19 + TypeScript Strict"</span>,</p>
                    <p className="pl-4">database: <span className="text-emerald-400">"PostgreSQL + RLS Multi-Tenant"</span>,</p>
                    <p className="pl-4">agentRuntime: <span className="text-emerald-400">"Gemini 3.8 / Python Tool Execution"</span>,</p>
                    <p className="pl-4">authMfaPolicy: <span className="text-amber-400">"MANDATORY_AAL2"</span>,</p>
                    <p className="pl-4">superAdminInvariant: <span className="text-cyan-400">"EXACTLY_ONE_ACCOUNT"</span></p>
                    <p>&#125;;</p>
                  </div>
                )}

                {activeConsoleTab === 'telemetry' && (
                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between border-b border-[#282a29] pb-1.5">
                      <span className="text-[#85857e]">Edge Latency (p99):</span>
                      <span className="text-emerald-400 font-bold">18ms (Global CDN)</span>
                    </div>
                    <div className="flex justify-between border-b border-[#282a29] pb-1.5">
                      <span className="text-[#85857e]">Cumulative Layout Shift:</span>
                      <span className="text-emerald-400 font-bold">0.000 (Target &lt; 0.1)</span>
                    </div>
                    <div className="flex justify-between border-b border-[#282a29] pb-1.5">
                      <span className="text-[#85857e]">Active Tenant Orgs:</span>
                      <span className="text-[#dfb15b] font-bold">24 Organizations</span>
                    </div>
                    <div className="flex justify-between border-b border-[#282a29] pb-1.5">
                      <span className="text-[#85857e]">AI Agent Throughput:</span>
                      <span className="text-purple-400 font-bold">1,420 workflows/hr</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#85857e]">Ledger Verification:</span>
                      <span className="text-cyan-400 font-bold">100% Cryptographic Match</span>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'verification' && (
                  <div className="space-y-1.5 text-[11px]">
                    <p className="text-emerald-400">[2026-11-22 19:40:02 UTC] SYSTEM_AUDIT: OK</p>
                    <p className="text-[#b4b2aa]">&gt; Verifying sign-off ledger TCT-PRJ-2026-9042</p>
                    <p className="text-[#85857e]">&gt; Git Commit: e7f89a2b1c3d4e5f6a7b8c9d...</p>
                    <p className="text-[#85857e]">&gt; Lead Architect: Priyanshu Gautam</p>
                    <p className="text-emerald-400">&gt; Signature Verified: 0x8f4c2e... VALID</p>
                    <p className="text-[#dfb15b]">&gt; SLA Warranty: Active through Jan 2027</p>
                  </div>
                )}

                {activeConsoleTab === 'slides' && (
                  <div className="space-y-3">
                    {publishedSlides.length > 0 ? (
                      <div>
                        <div className="relative h-44 rounded-lg overflow-hidden border border-[#282d30] bg-[#141719] flex items-center justify-center">
                          {currentSlide?.mediaUrl ? (
                            <img
                              src={currentSlide.mediaUrl}
                              alt={currentSlide.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-[#85857e]">
                              <Cpu size={28} className="text-[#dfb15b] mb-1" />
                              <span className="text-[10px] font-mono">TheCodexThrill Engineering Studio</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-3">
                            <span className="text-[9px] font-mono text-[#dfb15b] uppercase tracking-wider font-semibold">
                              SLIDE {activeSlideIndex + 1} OF {publishedSlides.length}
                            </span>
                            <h4 className="text-xs font-bold text-white leading-snug">
                              {currentSlide?.title}
                            </h4>
                            <p className="text-[10px] text-[#b4b2aa] font-mono truncate">
                              {currentSlide?.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2.5 text-xs font-mono">
                          <button
                            onClick={() => setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : publishedSlides.length - 1))}
                            className="px-2.5 py-1 rounded bg-[#1c2022] hover:bg-[#282d30] text-[#dfb15b] border border-[#282d30] transition-colors text-[11px]"
                          >
                            &larr; Prev
                          </button>
                          <div className="flex items-center gap-1.5">
                            {publishedSlides.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={() => setActiveSlideIndex(idx)}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === activeSlideIndex ? 'bg-[#dfb15b] w-4' : 'bg-[#3a3e3e] w-1.5'
                                }`}
                              />
                            ))}
                          </div>
                          <button
                            onClick={() => setActiveSlideIndex((prev) => (prev < publishedSlides.length - 1 ? prev + 1 : 0))}
                            className="px-2.5 py-1 rounded bg-[#1c2022] hover:bg-[#282d30] text-[#dfb15b] border border-[#282d30] transition-colors text-[11px]"
                          >
                            Next &rarr;
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-10 text-xs font-mono text-[#85857e]">
                        No published slides in CMS.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Console Footer */}
              <div className="px-4 py-2.5 bg-[#131616] border-t border-[#282a29] flex items-center justify-between text-[11px] font-mono text-[#85857e]">
                <span>Status: READY</span>
                <span className="text-[#dfb15b]">THECODEXTHRILL PLATFORM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Live Metrics Ribbon */}
        <div className="max-w-7xl mx-auto mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {hero.stats.map((st: { id: string; label: string; value: string; suffix: string }) => (
            <div
              key={st.id}
              className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] p-5 rounded-lg flex flex-col justify-center"
            >
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono">
                  {st.value}
                </span>
                <span className="text-lg font-bold text-[#dfb15b] font-mono">{st.suffix}</span>
              </div>
              <p className="text-xs text-[#85857e] uppercase font-mono tracking-wider mt-1">
                {st.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 1.5: SUPER ADMIN MANAGED HERO IMAGE & VIDEO SHOWCASE SLIDER */}
      <section className="px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header with Title, Live Badge & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#dfddd4] dark:border-[#282a29]">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c59836] dark:text-[#dfb15b] font-bold">
                  LIVE PRODUCTION SHOWCASE
                </span>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#c59836]/15 text-[#8c6d23] dark:text-[#dfb15b] border border-[#c59836]/30 font-semibold">
                  SUPER ADMIN CMS MANAGED
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight mt-1">
                Engineering Architecture &amp; Live Deployments
              </h2>
              <p className="text-xs text-[#68675f] dark:text-[#b4b2aa] mt-0.5">
                Scrollable image &amp; video showcases of client software, distributed cloud systems, and AI platforms
              </p>
            </div>

            {/* Carousel Controls & Super Admin CMS Shortcut */}
            <div className="flex items-center gap-3 shrink-0">
              {isSuperAdmin && (
                <button
                  onClick={() => {
                    setActiveAdminTab('content');
                    setCurrentTab('admin');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#c59836]/15 hover:bg-[#c59836]/25 border border-[#c59836]/40 text-[#8c6d23] dark:text-[#dfb15b] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                  title="Manage Slides in Super Admin CMS"
                >
                  <SlidersHorizontal size={13} />
                  <span>Manage in CMS</span>
                </button>
              )}

              <div className="flex items-center gap-1.5 bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] p-1 rounded-lg shadow-sm">
                <button
                  onClick={() => setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : activeSlides.length - 1))}
                  className="p-1.5 rounded text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#eeece5] dark:hover:bg-[#1c2022] transition-colors"
                  title="Previous Slide"
                >
                  <ChevronLeft size={16} />
                </button>

                <span className="px-2 text-xs font-mono font-bold text-[#171714] dark:text-[#f5f4f0]">
                  {String(activeSlideIndex + 1).padStart(2, '0')} / {String(activeSlides.length).padStart(2, '0')}
                </span>

                <button
                  onClick={() => setActiveSlideIndex((prev) => (prev < activeSlides.length - 1 ? prev + 1 : 0))}
                  className="p-1.5 rounded text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#eeece5] dark:hover:bg-[#1c2022] transition-colors"
                  title="Next Slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Main Visual Stage (Image or Video) */}
          <div 
            className="relative w-full h-[280px] sm:h-[420px] lg:h-[520px] rounded-2xl overflow-hidden border border-[#dfddd4] dark:border-[#282a29] bg-[#0c0e0e] shadow-xl group"
            onMouseEnter={() => setIsSlideHovered(true)}
            onMouseLeave={() => setIsSlideHovered(false)}
          >
            {/* Media Rendering: Video or Image */}
            {currentActiveSlide?.mediaUrl?.match(/\.(mp4|webm|ogg)|video/i) ? (
              <video
                key={currentActiveSlide.id}
                src={currentActiveSlide.mediaUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                key={currentActiveSlide?.id || 'active-slide'}
                src={currentActiveSlide?.mediaUrl || '/brand/thecodexthrill-banner.jpg'}
                alt={currentActiveSlide?.title || 'TheCodexThrill Showcase'}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80';
                }}
              />
            )}

            {/* Gradient Overlays for High Contrast Text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#dfb15b]/40 text-xs font-mono text-[#dfb15b] font-semibold">
                <Sparkles size={12} />
                <span>ARCHITECTURAL DELIVERABLE #{activeSlideIndex + 1}</span>
              </span>

              {currentActiveSlide?.mediaUrl?.match(/\.(mp4|webm|ogg)|video/i) ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/20 backdrop-blur-md border border-rose-500/40 text-[11px] font-mono text-rose-300 font-bold">
                  <Film size={12} /> Live Video
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white/90">
                  <Cpu size={12} className="text-[#dfb15b]" /> Production Release
                </span>
              )}
            </div>

            {/* Bottom Content Card Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pointer-events-none">
              <div className="space-y-2 max-w-2xl pointer-events-auto">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#dfb15b] font-bold block">
                  {currentActiveSlide?.subtitle || 'ENGINEERING CAPABILITY'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
                  {currentActiveSlide?.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#b4b2aa] leading-relaxed max-w-xl drop-shadow">
                  Engineered with Next.js 15, PostgreSQL Row-Level Security, and Autonomous AI Agent runtime at TheCodexThrill dual engineering hubs (Agra &amp; Mathura).
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 pointer-events-auto">
                <button
                  onClick={() => setCurrentTab('estimator')}
                  className="px-5 py-2.5 rounded-lg bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] font-bold text-xs font-mono flex items-center gap-2 shadow-lg transition-all"
                >
                  <span>Scope Similar System</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Navigation Arrows on the Canvas (Always visible on mobile touch, hover on desktop) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : activeSlides.length - 1));
              }}
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer z-10"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveSlideIndex((prev) => (prev < activeSlides.length - 1 ? prev + 1 : 0));
              }}
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer z-10"
              aria-label="Next Slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Interactive Scrollable Filmstrip / Thumbnails Rail */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin">
            {activeSlides.map((slide, idx) => {
              const isSelected = idx === activeSlideIndex;
              return (
                <button
                  key={slide.id || idx}
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`relative flex items-center gap-3 p-2 rounded-xl text-left transition-all shrink-0 w-64 sm:w-72 border cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#151818] border-[#dfb15b] shadow-md ring-1 ring-[#dfb15b]'
                      : 'bg-[#eeece5] dark:bg-[#101212] border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/40 opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* Thumbnail Image */}
                  <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-black/20">
                    <img
                      src={slide.mediaUrl || '/brand/thecodexthrill-banner.jpg'}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                    {slide.mediaUrl?.match(/\.(mp4|webm|ogg)|video/i) && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-rose-400">
                        <Film size={12} />
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Info */}
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-[#8c6d23] dark:text-[#dfb15b] font-bold block">
                      0{idx + 1} // SLIDE
                    </span>
                    <p className={`text-xs font-bold truncate ${isSelected ? 'text-[#171714] dark:text-[#f5f4f0]' : 'text-[#68675f] dark:text-[#b4b2aa]'}`}>
                      {slide.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 2: TRUST & ENGINEERING PRINCIPLES STRIP */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm rounded-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0ede6] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#c59836] dark:text-[#dfb15b] shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#171714] dark:text-[#f5f4f0]">Security &amp; Zero-Trust</h4>
              <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] mt-1 leading-relaxed">
                PostgreSQL RLS tenant isolation, mandatory MFA AAL2 for all platform admins, and zero plain-text storage of credentials.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0ede6] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#c59836] dark:text-[#dfb15b] shrink-0">
              <Zap size={20} />
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#171714] dark:text-[#f5f4f0]">Ultra-High Velocity</h4>
              <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] mt-1 leading-relaxed">
                2-week agile engineering sprints with dedicated GitHub access, CI/CD automated staging previews, and rapid turnarounds.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#f0ede6] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#c59836] dark:text-[#dfb15b] shrink-0">
              <FileCheck size={20} />
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#171714] dark:text-[#f5f4f0]">Cryptographic Verification</h4>
              <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] mt-1 leading-relaxed">
                Every release and architecture audit is signed with a tamper-proof cryptographic hash and Git commit ID verified in our ledger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE ENGINEERING CAPABILITIES */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#c59836] dark:text-[#dfb15b]">
                Capabilities &amp; Practice Areas
              </span>
              <h2 className="text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
                Full-Lifecycle Software Engineering
              </h2>
            </div>
            <button
              onClick={() => setCurrentTab('services')}
              className="text-xs font-mono text-[#c59836] dark:text-[#dfb15b] hover:text-[#f4cc82] flex items-center gap-1 group"
            >
              <span>View All 6 Specialized Practices</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv: CompanyServiceItem) => (
              <div
                key={srv.id}
                className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] shadow-sm rounded-xl p-6 flex flex-col justify-between group hover:border-[#dfb15b]/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span suppressHydrationWarning className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#eeece5] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[#68675f] dark:text-[#85857e]">
                      {mounted ? srv.category : srv.category}
                    </span>
                    {srv.isPopular && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/15 text-[#8c6d23] dark:text-[#dfb15b] border border-[#dfb15b]/30 font-semibold">
                        High Demand
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#171714] dark:text-[#f5f4f0] group-hover:text-[#c59836] dark:group-hover:text-[#dfb15b] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] mt-2 leading-relaxed">
                    {srv.shortDesc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#dfddd4] dark:border-[#282a29] space-y-1.5">
                    {srv.features.slice(0, 3).map((f: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#5e5d56] dark:text-[#b4b2aa]">
                        <CheckCircle2 size={13} className="text-[#c59836] dark:text-[#dfb15b] shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#dfddd4] dark:border-[#282a29] flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-[#85857e]">Starting at </span>
                    <span className="text-[#c59836] dark:text-[#dfb15b] font-bold">{srv.startingPrice}</span>
                  </div>
                  <button
                    onClick={() => setCurrentTab('estimator')}
                    className="text-[#171714] dark:text-[#f5f4f0] hover:text-[#c59836] dark:hover:text-[#dfb15b] flex items-center gap-1 font-semibold"
                  >
                    <span>Scope Sprint</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTED CASE STUDIES & PROVEN IMPACT */}
      <section className="px-4 sm:px-6 lg:px-8 bg-[#f8f7f2] dark:bg-[#0c0e0e] py-16 border-y border-[#dfddd4] dark:border-[#282a29] transition-colors">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#c59836] dark:text-[#dfb15b]">
                Selected Work &amp; Case Studies
              </span>
              <h2 className="text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
                Engineered for Global Scale
              </h2>
            </div>
            <button
              onClick={() => setCurrentTab('portfolio')}
              className="text-xs font-mono text-[#c59836] dark:text-[#dfb15b] hover:text-[#f4cc82] flex items-center gap-1 group font-semibold"
            >
              <span>Explore All Verified Projects ({caseStudies.length})</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.slice(0, 6).map((cs: CaseStudyItem) => (
              <div
                key={cs.id}
                className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-[#dfb15b]/50 shadow-sm hover:shadow-gold-subtle transition-all"
              >
                {/* Project Image & Live Badge */}
                <div className="relative w-full h-48 bg-[#181a1b] overflow-hidden">
                  {cs.imageUrl ? (
                    <img
                      src={cs.imageUrl}
                      alt={cs.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#f0ede6] dark:bg-[#151818] text-[#85857e]">
                      <Globe size={32} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[#f5f4f0] border border-white/20 font-semibold">
                      {cs.projectType || 'Web Platform'}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-400/30 font-bold uppercase">
                      Live Delivery
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-mono text-[#dfb15b] uppercase font-bold tracking-wider block">
                      {cs.industry} · {cs.client}
                    </span>
                    <h3 className="text-base font-bold text-white tracking-tight mt-0.5 line-clamp-1">
                      {cs.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] leading-relaxed line-clamp-3">
                      {cs.summary}
                    </p>

                    {/* Impact Metric Chips */}
                    <div className="grid grid-cols-2 gap-2 mt-4 p-2.5 bg-[#f8f6f0] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-center">
                      <div>
                        <span className="text-base font-extrabold text-[#c59836] dark:text-[#dfb15b] font-mono block">
                          {cs.impactMetric1}
                        </span>
                        <span className="text-[9px] text-[#85857e] uppercase font-mono tracking-wider block mt-0.5">
                          {cs.impactLabel1}
                        </span>
                      </div>
                      <div className="border-l border-[#dfddd4] dark:border-[#282a29]">
                        <span className="text-base font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono block">
                          {cs.impactMetric2}
                        </span>
                        <span className="text-[9px] text-[#85857e] uppercase font-mono tracking-wider block mt-0.5">
                          {cs.impactLabel2}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#dfddd4] dark:border-[#282a29] space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {cs.techStack.slice(0, 3).map((t: string, idx: number) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#eeece5] dark:bg-[#151818] text-[#5e5d56] dark:text-[#85857e] border border-[#dfddd4] dark:border-[#282a29]">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      {cs.liveUrl ? (
                        <a
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#dfb15b] hover:text-[#f4cc82] transition-colors"
                        >
                          <span>Visit Live System</span>
                          <ExternalLink size={12} className="stroke-[2.5]" />
                        </a>
                      ) : (
                        <button
                          onClick={() => setCurrentTab('portfolio')}
                          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#dfb15b] hover:text-[#f4cc82]"
                        >
                          <span>View Case Study</span>
                          <ArrowRight size={12} />
                        </button>
                      )}

                      <button
                        onClick={() => setCurrentTab('verify')}
                        className="text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0] transition-colors"
                      >
                        Verify Ledger
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE TECH STACK MATRIX */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#c59836] dark:text-[#dfb15b]">
                Engineering Ecosystem
              </span>
              <h2 className="text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
                Modern Technology Matrix
              </h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#eeece5] dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-lg shadow-sm">
              {techCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedTechCategory(cat)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    selectedTechCategory === cat
                      ? 'bg-[#dfb15b] text-[#080909] font-bold shadow-sm'
                      : 'text-[#68675f] dark:text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredTech.map((item: TechStackItem) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-lg p-4 flex flex-col justify-between hover:border-[#dfb15b]/40 shadow-sm transition-all group"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#85857e] uppercase">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-semibold text-[#171714] dark:text-[#f5f4f0] mt-1 group-hover:text-[#c59836] dark:group-hover:text-[#dfb15b] transition-colors">
                    {item.name}
                  </h4>
                </div>
                <div className="mt-3 pt-2 border-t border-[#dfddd4] dark:border-[#282a29] flex items-center justify-between text-[11px] font-mono text-[#c59836] dark:text-[#dfb15b]">
                  <span>{item.level}</span>
                  <Code2 size={13} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT REVIEWS */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#c59836] dark:text-[#dfb15b]">
              Enterprise Testimonials
            </span>
            <h2 className="text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
              Endorsed by Technical Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t: TestimonialItem) => (
              <div
                key={t.id}
                className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#c59836] dark:text-[#dfb15b] mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] leading-relaxed italic">
                    "{t.review}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#dfddd4] dark:border-[#282a29] flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.clientName}
                    className="w-10 h-10 rounded-full object-cover border border-[#dfb15b]/40"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{t.clientName}</h5>
                    <p className="text-[11px] text-[#85857e]">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: THE 4-STEP SPRINT METHODOLOGY (HOW WE DELIVER) */}
      <section className="px-4 sm:px-6 lg:px-8 bg-[#f8f7f2] dark:bg-[#0c0e0e] py-16 border-y border-[#dfddd4] dark:border-[#282a29]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              Engineering Lifecycle
            </span>
            <h2 className="text-3xl font-extrabold text-[#171714] dark:text-[#f5f4f0]">
              The 4-Step Production Delivery Sprint
            </h2>
            <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
              Our battle-tested workflow ensures deterministic velocity, zero tech debt, and cryptographic quality from concept to production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] space-y-4 relative shadow-sm">
              <span className="text-3xl font-extrabold font-mono text-[#dfb15b]/30 block">01</span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">DAYS 1 – 3</span>
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Architecture Blueprinting &amp; Threat Modeling</h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                  We draft multi-tenant schema specifications, API contracts, RLS kernel policies, and identify security threat vectors before writing code.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] space-y-4 relative shadow-sm">
              <span className="text-3xl font-extrabold font-mono text-[#dfb15b]/30 block">02</span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">WEEK 1</span>
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Interactive Sandbox &amp; Automated CI/CD</h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                  Client receives a live staging sandbox on Day 7 with automated PR previews, branch tests, and interactive UI component playgrounds.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] space-y-4 relative shadow-sm">
              <span className="text-3xl font-extrabold font-mono text-[#dfb15b]/30 block">03</span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">WEEKS 2 – 4</span>
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Hardened Build &amp; RLS Isolation Verification</h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                  Full-stack engineering of web platforms, mobile apps, or AI agent pipelines backed by unit tests, penetration scans, and 0-leakage verification.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] space-y-4 relative shadow-sm">
              <span className="text-3xl font-extrabold font-mono text-[#dfb15b]/30 block">04</span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">DELIVERY &amp; WARRANTY</span>
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Cryptographic Sign-off &amp; 6-Month Active SLA</h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                  100% intellectual property transfer, cryptographic ledger hashing, and 180 days of active warranty covering bug fixes and maintenance at zero cost.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: ENTERPRISE INDUSTRY SOLUTIONS */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
                Specialized Sector Capabilities
              </span>
              <h2 className="text-3xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
                Engineered for High-Velocity Industries
              </h2>
            </div>
            <button
              onClick={() => setCurrentTab('services')}
              className="text-xs font-mono text-[#dfb15b] hover:text-[#f4cc82] flex items-center gap-1 font-semibold"
            >
              <span>View All Capabilities</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <CreditCard size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">FinTech &amp; Digital Banking</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Cryptographically audited transaction ledgers, escrow milestone systems, double-entry accounting engines, and PCI-DSS compliance.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                PCI-DSS · Multi-Tenant RLS · Escrow
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Activity size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">HealthTech &amp; Telehealth</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                HIPAA-compliant video consultations with WebRTC, real-time patient vitals telemetry, and AI-assisted clinical note transcription.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                HIPAA · WebRTC · AI Clinical Notes
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Truck size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Logistics &amp; Global Fleet</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Real-time vessel and truck dispatch telemetry control planes, customs document validation pipelines, and GPS tracking.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                Kafka · Sub-Second Dispatch · IoT
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <ShoppingBag size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">High-Throughput E-Commerce</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Headless storefronts built on Next.js 15, lightning-fast UPI / Razorpay / Stripe checkouts, and flash-sale traffic absorption.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                Next.js 15 · Edge Cache · Instant Checkout
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Cpu size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Autonomous AI Agents &amp; RAG</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Tool-augmented multi-agent systems, context-grounded hybrid search vectors, and structured schema extraction pipelines.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                Gemini 2.5/3.8 · LangChain · pgvector
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] space-y-3 hover:border-[#dfb15b]/50 shadow-sm transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
                <Layers size={20} />
              </div>
              <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Turnkey Multi-Tenant SaaS</h3>
              <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
                Complete subscription platforms with team seats, developer API keys, usage-based rate limits, and administrative controls.
              </p>
              <div className="pt-2 text-[10px] font-mono text-[#dfb15b] font-bold">
                Stripe Billing · PostgreSQL RLS · RBAC
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: ENTERPRISE FREQUENTLY ASKED QUESTIONS (AEO & GEO OPTIMIZED) */}
      <section className="px-4 sm:px-6 lg:px-8 bg-[#f8f7f2] dark:bg-[#0c0e0e] py-16 border-y border-[#dfddd4] dark:border-[#282a29]">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              Direct Answers &amp; Advisory
            </span>
            <h2 className="text-3xl font-extrabold text-[#171714] dark:text-[#f5f4f0]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
              Transparent information on intellectual property ownership, our 6-month active warranty, pricing models, and regional hubs in Agra and Mathura.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'What makes TheCodexThrill Agra & Mathura’s #1 Software and IT Company?',
                a: 'TheCodexThrill combines Silicon Valley-grade software engineering (Next.js 15, React 19, TypeScript, PostgreSQL Multi-Tenant RLS, and Autonomous AI Agents) with physical local offices in Uttar Pradesh (Global Head Office in Agra and AI Innovation Lab in Mathura). Clients enjoy in-person architecture strategy meetings, 100% intellectual property ownership, and our signature 6-Month Active Code Warranty.'
              },
              {
                q: 'Who owns the intellectual property and source code produced by TheCodexThrill?',
                a: 'You own 100% of the intellectual property, proprietary source code, repositories, and architecture documentation. Upon milestone completion, full ownership and repository permissions are cryptographically transferred to your company. We do not lock clients into proprietary vendor platforms.'
              },
              {
                q: 'What is included in the signature 6-Month Active Code Warranty?',
                a: 'Every production deliverable is backed by our 180-day SLA warranty at zero extra charge. This guarantees swift remediation of any unexpected bugs, zero-day security patch updates, performance tuning, and server configuration support.'
              },
              {
                q: 'How does TheCodexThrill guarantee confidentiality and data security?',
                a: 'We operate under strict bilateral Non-Disclosure Agreements (NDAs). All development occurs in air-gapped staging environments with PostgreSQL kernel-level Row-Level Security (RLS) isolation. No internal credentials, sensitive business figures, or employee information are ever exposed to the public.'
              },
              {
                q: 'Can TheCodexThrill engineer both native mobile apps and enterprise web platforms?',
                a: 'Yes. Our specialized engineering pods build unified cross-platform mobile apps for iOS and Android using React Native and Flutter, as well as high-throughput cloud web applications with Next.js, Go microservices, and AWS / Google Cloud infrastructure.'
              },
              {
                q: 'How does your location-aware sprint pricing work?',
                a: 'We provide transparent, fixed-sprint pricing. Our interactive estimator automatically detects your location to display pricing in Indian Rupees (₹ INR) for Indian enterprises or US Dollars ($ USD) for international partners, with zero hidden hourly billing surprises.'
              }
            ].map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-[#121415] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[#dfb15b] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed border-t border-[#dfddd4] dark:border-[#282a29] bg-[#fcfbf8] dark:bg-[#141719]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM HIGH-CONVERSION CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white dark:bg-[#101212] border-2 border-[#dfb15b]/40 rounded-3xl p-8 sm:p-14 text-center space-y-6 shadow-md relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
              Agra Head Office &amp; Mathura Regional AI Lab
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171714] dark:text-[#f5f4f0]">
              Ready to Architect Your Next Production System?
            </h2>
            <p className="text-xs sm:text-sm text-[#5a5953] dark:text-[#b4b2aa]">
              Partner with Agra &amp; Mathura’s premier engineering firm. Fixed-price sprints, 100% intellectual property ownership, and 6-month active SLA code warranty.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setCurrentTab('estimator')}
              className="px-6 py-3.5 rounded-xl bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono shadow-sm flex items-center gap-2"
            >
              <span>Instant Project Estimator (₹ / $)</span>
              <ArrowRight size={14} />
            </button>
            <button
              onClick={() => setCurrentTab('contact')}
              className="px-6 py-3.5 rounded-xl bg-[#eeece5] dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] text-[#171714] dark:text-[#f5f4f0] font-mono text-xs font-semibold hover:border-[#dfb15b]/40"
            >
              Consult Architects in Agra / Mathura
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}; 
"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  Calculator, 
  CheckCircle2, 
  Users, 
  Clock, 
  ShieldCheck,
  Send,
  Globe2,
  MapPin,
  Sparkles
} from 'lucide-react';

type CurrencyMode = 'INR' | 'USD';

interface ModuleOption {
  id: string;
  name: string;
  priceUSD: number;
  priceINR: number;
  time: string;
}

export const CostEstimatorPage: React.FC = () => {
  const { submitLead, setCurrentTab, showToast } = useCompany();

  // Location-based Currency Auto-Detection
  const detectInitialLocation = (): { currency: CurrencyMode; isAutoDetected: boolean; locationName: string } => {
    if (typeof window === 'undefined') {
      return { currency: 'INR', isAutoDetected: false, locationName: 'India' };
    }
    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      const lang = (typeof navigator !== 'undefined' ? navigator.language : '').toLowerCase();
      const languages = (typeof navigator !== 'undefined' ? (navigator.languages || []) : []).map(l => l.toLowerCase());
      
      const isIndiaTz = tz.includes('kolkata') || tz.includes('calcutta') || tz.includes('asia/calcutta') || tz.includes('india');
      const isIndiaLang = lang.includes('-in') || lang === 'hi' || lang.startsWith('hi-');
      const isIndiaList = languages.some(l => l.includes('-in') || l.startsWith('hi'));

      if (isIndiaTz || isIndiaLang || isIndiaList) {
        return { currency: 'INR', isAutoDetected: true, locationName: 'India' };
      }
      return { currency: 'USD', isAutoDetected: true, locationName: 'International' };
    } catch {
      return { currency: 'INR', isAutoDetected: false, locationName: 'India' };
    }
  };

  const [locationMeta] = useState(() => detectInitialLocation());
  const [currency, setCurrency] = useState<CurrencyMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tct_preferred_currency');
      if (saved === 'INR' || saved === 'USD') return saved;
      return detectInitialLocation().currency;
    }
    return 'INR';
  });

  const handleCurrencyChange = (newCurr: CurrencyMode) => {
    setCurrency(newCurr);
    if (typeof window !== 'undefined') {
      localStorage.setItem('tct_preferred_currency', newCurr);
    }
    showToast(`Pricing updated to ${newCurr === 'INR' ? 'Indian Rupees (₹ INR)' : 'US Dollars ($ USD)'}`);
  };

  // Selections
  const [tier, setTier] = useState<'mvp' | 'scaleup' | 'enterprise'>('scaleup');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Web Architecture (Next.js 15 / React 19)',
    'PostgreSQL Database & Multi-Tenant RLS'
  ]);
  const [sprintDuration, setSprintDuration] = useState<number>(4);
  const [slaTier, setSlaTier] = useState<string>('6 Months Active SLA & Code Warranty');

  // Contact Form for lead submission
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Module Pricing calibrated to Indian & Global Industry Standards
  const MODULE_OPTIONS: ModuleOption[] = [
    { 
      id: 'web', 
      name: 'Web Architecture (Next.js 15 / React 19)', 
      priceUSD: 450, 
      priceINR: 32000, 
      time: '+1.5 wks' 
    },
    { 
      id: 'backend', 
      name: 'PostgreSQL Database & Multi-Tenant RLS', 
      priceUSD: 350, 
      priceINR: 24000, 
      time: '+1 wk' 
    },
    { 
      id: 'ai', 
      name: 'Autonomous AI Agents & RAG Integration', 
      priceUSD: 400, 
      priceINR: 28000, 
      time: '+1.5 wks' 
    },
    { 
      id: 'mobile', 
      name: 'Cross-Platform Mobile App (iOS & Android)', 
      priceUSD: 500, 
      priceINR: 35000, 
      time: '+2 wks' 
    },
    { 
      id: 'devops', 
      name: 'Cloud Infrastructure, CI/CD & DevOps Hosting', 
      priceUSD: 200, 
      priceINR: 14000, 
      time: '+3 days' 
    },
    { 
      id: 'billing', 
      name: 'Payment Gateway (UPI / Razorpay / Stripe) & Invoicing', 
      priceUSD: 180, 
      priceINR: 12000, 
      time: '+3 days' 
    },
  ];

  const toggleModule = (name: string) => {
    if (selectedModules.includes(name)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter(m => m !== name));
      } else {
        showToast('At least one architecture module must be selected.');
      }
    } else {
      setSelectedModules([...selectedModules, name]);
    }
  };

  const formatPrice = (amount: number, curr: CurrencyMode) => {
    if (curr === 'INR') {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
    return `$${amount.toLocaleString('en-US')}`;
  };

  // Base tier multiplier
  const tierMultiplier = tier === 'mvp' ? 0.80 : tier === 'scaleup' ? 1.0 : 1.30;
  const rawSum = selectedModules.reduce((acc, mName) => {
    const mod = MODULE_OPTIONS.find(o => o.name === mName);
    if (!mod) return acc + (currency === 'INR' ? 15000 : 250);
    return acc + (currency === 'INR' ? mod.priceINR : mod.priceUSD);
  }, 0);

  const estimatedTotal = Math.round(rawSum * tierMultiplier);
  const minRange = Math.round(estimatedTotal * 0.9);
  const maxRange = Math.round(estimatedTotal * 1.15);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email) {
      showToast('Please enter your name and email.');
      return;
    }

    const formattedBudget = `${formatPrice(minRange, currency)} – ${formatPrice(maxRange, currency)}`;
    const editionLabel = tier === 'mvp' ? 'STARTER EDITION' : tier === 'scaleup' ? 'BUSINESS STANDARD' : 'ENTERPRISE CUSTOM';

    submitLead({
      clientName,
      email,
      phone: phone || 'Not provided',
      company: company || 'Independent / Stealth',
      serviceInterested: `${editionLabel} (${currency}): ${selectedModules.join(', ')}`,
      budgetRange: formattedBudget,
      timeline: `${sprintDuration} Weeks Sprint`,
      message: message || `Sprint estimate generated in ${currency} for ${selectedModules.length} modules under ${slaTier}.`
    });

    setSubmitted(true);
    showToast('Sprint estimate dispatched to TheCodexThrill senior engineering team.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <Calculator size={14} className="text-[#dfb15b]" />
          <span>LOCATION-AWARE PROJECT ESTIMATOR & SPRINT CALCULATOR</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Configure Your Engineering Sprint
        </h1>
        <p className="text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          Transparent, fixed-sprint engineering estimates designed for both India and international markets. Auto-adapts between Indian Rupee (₹ INR) and US Dollar ($ USD) based on your location.
        </p>
      </div>

      {/* LOCATION & CURRENCY SELECTOR STRIP */}
      <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b] shrink-0">
            <Globe2 size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-bold">
                Location Adaptive Mode:
              </span>
              <span className="text-xs font-semibold text-[#171714] dark:text-[#f5f4f0]">
                {currency === 'INR' ? '🇮🇳 India (INR ₹)' : '🌐 International (USD $)'}
              </span>
            </div>
            <p className="text-[11px] text-[#7d7c75] dark:text-[#85857e] mt-0.5">
              {locationMeta.isAutoDetected 
                ? `Auto-detected from your browser location: ${locationMeta.locationName}. You can also switch manually.`
                : 'Displaying prices tailored to your region.'}
            </p>
          </div>
        </div>

        {/* Currency Switcher Buttons */}
        <div className="flex items-center p-1 rounded-xl bg-[#f8f7f2] dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] shrink-0">
          <button
            type="button"
            onClick={() => handleCurrencyChange('INR')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              currency === 'INR'
                ? 'bg-[#dfb15b] text-[#080909] shadow-sm'
                : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
            }`}
          >
            <span>🇮🇳 ₹ INR (India)</span>
          </button>
          <button
            type="button"
            onClick={() => handleCurrencyChange('USD')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              currency === 'USD'
                ? 'bg-[#dfb15b] text-[#080909] shadow-sm'
                : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
            }`}
          >
            <span>🌐 $ USD (Global)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Configurator (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Step 1: Scale Tier */}
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-6 space-y-4 shadow-sm dark:shadow-md">
            <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
              Step 1: Choose Project Scale & Edition
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTier('mvp')}
                className={`p-4 rounded-lg border text-left transition-all ${
                  tier === 'mvp'
                    ? 'border-[#dfb15b] bg-[#dfb15b]/10 text-[#171714] dark:text-[#f5f4f0]'
                    : 'border-[#dfddd4] dark:border-[#282a29] bg-[#f8f7f2] dark:bg-[#151818] text-[#5a5953] dark:text-[#b4b2aa] hover:border-[#dfb15b]/40'
                }`}
              >
                <span className="text-[10px] font-mono uppercase text-[#dfb15b] block font-bold tracking-wider">STARTER / MVP</span>
                <span className="text-sm font-semibold block mt-1">Starter Edition</span>
                <span className="text-[11px] text-[#7d7c75] dark:text-[#85857e] block mt-1">Essential launch & rapid MVP</span>
              </button>

              <button
                type="button"
                onClick={() => setTier('scaleup')}
                className={`p-4 rounded-lg border text-left transition-all ${
                  tier === 'scaleup'
                    ? 'border-[#dfb15b] bg-[#dfb15b]/10 text-[#171714] dark:text-[#f5f4f0]'
                    : 'border-[#dfddd4] dark:border-[#282a29] bg-[#f8f7f2] dark:bg-[#151818] text-[#5a5953] dark:text-[#b4b2aa] hover:border-[#dfb15b]/40'
                }`}
              >
                <span className="text-[10px] font-mono uppercase text-[#dfb15b] block font-bold tracking-wider">MOST POPULAR</span>
                <span className="text-sm font-semibold block mt-1">Business Standard</span>
                <span className="text-[11px] text-[#7d7c75] dark:text-[#85857e] block mt-1">Full production web & app system</span>
              </button>

              <button
                type="button"
                onClick={() => setTier('enterprise')}
                className={`p-4 rounded-lg border text-left transition-all ${
                  tier === 'enterprise'
                    ? 'border-[#dfb15b] bg-[#dfb15b]/10 text-[#171714] dark:text-[#f5f4f0]'
                    : 'border-[#dfddd4] dark:border-[#282a29] bg-[#f8f7f2] dark:bg-[#151818] text-[#5a5953] dark:text-[#b4b2aa] hover:border-[#dfb15b]/40'
                }`}
              >
                <span className="text-[10px] font-mono uppercase text-[#dfb15b] block font-bold tracking-wider">CUSTOM SCALE</span>
                <span className="text-sm font-semibold block mt-1">Enterprise Custom</span>
                <span className="text-[11px] text-[#7d7c75] dark:text-[#85857e] block mt-1">High-traffic scale & custom workflows</span>
              </button>
            </div>
          </div>

          {/* Step 2: Architecture Modules */}
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-6 space-y-4 shadow-sm dark:shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
                Step 2: Select Features & Engineering Modules
              </span>
              <span className="text-xs text-[#7d7c75] dark:text-[#85857e]">
                {selectedModules.length} Selected
              </span>
            </div>

            <div className="space-y-2.5">
              {MODULE_OPTIONS.map((mod) => {
                const isSelected = selectedModules.includes(mod.name);
                const priceLabel = formatPrice(currency === 'INR' ? mod.priceINR : mod.priceUSD, currency);

                return (
                  <div
                    key={mod.id}
                    onClick={() => toggleModule(mod.name)}
                    className={`p-3.5 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#dfb15b]/60 bg-[#dfb15b]/5 text-[#171714] dark:text-[#f5f4f0]'
                        : 'border-[#dfddd4] dark:border-[#282a29] bg-[#fdfdfb] dark:bg-[#0c0e0e] text-[#5a5953] dark:text-[#85857e] hover:border-[#dfb15b]/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border ${isSelected ? 'bg-[#dfb15b] border-[#dfb15b] text-[#080909]' : 'border-[#b5b4ac] dark:border-[#41433f]'}`}>
                        {isSelected && <CheckCircle2 size={14} className="stroke-[3]" />}
                      </div>
                      <span className="text-sm font-medium">{mod.name}</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="text-[#7d7c75] dark:text-[#85857e]">{mod.time}</span>
                      <span className="text-[#dfb15b] font-bold">+{priceLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Sprint Duration & SLA Warranty */}
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-6 space-y-4 shadow-sm dark:shadow-md">
            <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] font-semibold">
              Step 3: Sprint Timeline & Warranty Terms
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1.5">
                  Target Sprint Duration
                </label>
                <select
                  value={sprintDuration}
                  onChange={(e) => setSprintDuration(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-white dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                >
                  <option value={2}>2 Weeks (Rapid Launch / Core Features)</option>
                  <option value={4}>4 Weeks (Standard Production Sprint)</option>
                  <option value={8}>6-8 Weeks (Full-Stack Multi-Platform)</option>
                  <option value={12}>10-12 Weeks (Enterprise Custom Solution)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1.5">
                  Active Code Warranty & SLA
                </label>
                <select
                  value={slaTier}
                  onChange={(e) => setSlaTier(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                >
                  <option value="3 Months Bug-Fix & Support Warranty">3 Months Bug-Fix & Support Warranty</option>
                  <option value="6 Months Active Code Warranty">6 Months Active Code Warranty (Standard Included)</option>
                  <option value="12 Months Comprehensive AMC & Dedicated Support">12 Months Comprehensive AMC & Dedicated Support</option>
                </select>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Estimated Summary & Lead Submission (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 relative lg:sticky lg:top-24">
          
          {/* Summary Card */}
          <div className="bg-white dark:bg-[#101212] border border-[#dfb15b]/40 rounded-xl p-5 sm:p-6 shadow-md dark:shadow-gold-subtle space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#dfddd4] dark:border-[#282a29]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7d7c75] dark:text-[#85857e]">
                  ESTIMATED INVESTMENT RANGE ({currency})
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#dfb15b] font-mono break-words leading-tight">
                    {formatPrice(minRange, currency)} – {formatPrice(maxRange, currency)}
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 self-start sm:self-auto">
                Fixed-Sprint
              </span>
            </div>

            {/* Team Pod Breakdown */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] block">
                Assigned Engineering Pod (Agra & Mathura Hubs)
              </span>
              <div className="space-y-1.5 text-xs text-[#5a5953] dark:text-[#b4b2aa] font-mono">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-[#dfb15b]" />
                    <span>Lead Systems Architect</span>
                  </span>
                  <span className="text-[#dfb15b]">1 FTE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-[#dfb15b]" />
                    <span>Senior Full-Stack Engineers</span>
                  </span>
                  <span className="text-[#dfb15b]">2 FTE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Users size={13} className="text-[#dfb15b]" />
                    <span>DevSecOps & QA Lead</span>
                  </span>
                  <span className="text-[#dfb15b]">1 FTE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-[#dfb15b]" />
                    <span>Delivery Target</span>
                  </span>
                  <span className="text-[#171714] dark:text-[#f5f4f0] font-bold">{sprintDuration} Weeks</span>
                </div>
              </div>
            </div>

            {/* Submit Lead Form */}
            {!submitted ? (
              <form onSubmit={handleLeadSubmit} className="pt-4 border-t border-[#dfddd4] dark:border-[#282a29] space-y-3">
                <span className="text-xs font-mono uppercase text-[#dfb15b] block font-semibold">
                  Receive Official Proposal & Statement of Work
                </span>

                <div>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Your Full Name *"
                    className="w-full px-3 py-2 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-md text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email Address *"
                    className="w-full px-3 py-2 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-md text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp"
                    className="w-full px-3 py-2 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-md text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company Entity"
                    className="w-full px-3 py-2 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-md text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                  />
                </div>

                <div>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any specific architectural requirements or constraints..."
                    className="w-full px-3 py-2 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-md text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#dfb15b] text-[#080909] font-bold text-xs rounded-lg hover:bg-[#f4cc82] transition-colors flex items-center justify-center gap-2 font-mono uppercase tracking-wider shadow-sm"
                >
                  <Send size={14} />
                  <span>Lock Sprint & Send SOW Request</span>
                </button>
              </form>
            ) : (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-center space-y-2">
                <CheckCircle2 size={24} className="text-emerald-500 dark:text-emerald-400 mx-auto" />
                <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">SOW Request Received</h4>
                <p className="text-[11px] text-[#5a5953] dark:text-[#b4b2aa]">
                  Our lead architect will contact {email} within 2 business hours with your formal sprint specification.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono text-[#dfb15b] underline"
                >
                  Configure another sprint
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 text-[11px] text-[#7d7c75] dark:text-[#85857e]">
              <ShieldCheck size={13} className="text-[#dfb15b]" />
              <span>Includes NDA protection & cryptographic sign-off.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

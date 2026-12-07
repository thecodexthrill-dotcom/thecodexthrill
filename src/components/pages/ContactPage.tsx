"use client";

import React, { useState, useEffect } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Terminal,
  Building2,
  Clock,
  Sparkles,
  ArrowRight,
  Edit3
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings, aboutContent, submitLead, showToast, isSuperAdmin, setCurrentTab, setActiveAdminTab } = useCompany();

  const offices = aboutContent.offices || {};
  const agraTitle = offices.agraTitle || 'Head Office — Agra';
  const agraBadge = offices.agraBadge || 'GLOBAL HQ';
  const agraAddress = offices.agraAddress || settings.agraAddress || settings.address;
  const agraHours = offices.agraHours || settings.workingHours;
  const agraPhone = offices.agraPhone || settings.phone;
  const agraEmail = offices.agraEmail || settings.email;

  const mathuraTitle = offices.mathuraTitle || 'Branch Office — Mathura';
  const mathuraBadge = offices.mathuraBadge || 'AI LAB';
  const mathuraAddress = offices.mathuraAddress || settings.mathuraAddress;
  const mathuraHours = offices.mathuraHours || settings.mathuraWorkingHours;
  const mathuraPhone = offices.mathuraPhone || settings.mathuraPhone || settings.phone;
  const mathuraEmail = offices.mathuraEmail || settings.mathuraEmail;

  // Ensure page opens at top immediately on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterested, setServiceInterested] = useState('High-Performance Web Applications');
  const [budgetRange, setBudgetRange] = useState('$10,000 – $25,000');
  const [timeline, setTimeline] = useState('Within 4 Weeks');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email || !message) {
      showToast('Please fill in your name, email, and message.');
      return;
    }

    submitLead({
      clientName,
      email,
      phone: phone || 'Not provided',
      company: company || 'Stealth / Individual',
      serviceInterested,
      budgetRange,
      timeline,
      message
    });

    setSubmitted(true);
    showToast('Your message was routed directly to TheCodexThrill senior engineering desk.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <Terminal size={14} className="text-[#dfb15b]" />
          <span>DIRECT ENGINEERING CONSULTATION</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Initiate Technical Discovery
        </h1>
        <p className="text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          Connect directly with our Lead Systems Architects to review your system requirements, sprint scope, or architecture audit.
        </p>

        {isSuperAdmin && (
          <div className="pt-2">
            <button
              onClick={() => {
                setActiveAdminTab('content');
                setCurrentTab('admin');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#dfb15b]/15 text-[#dfb15b] border border-[#dfb15b]/30 text-xs font-mono font-bold hover:bg-[#dfb15b]/25 transition-colors"
            >
              <Edit3 size={13} />
              <span>Super Admin: Manage Contact Details in CMS</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Info (5 Cols - Fully Dynamic from Super Admin CMS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 space-y-6 shadow-sm">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#dfb15b] font-bold">
                Direct Engineering Desk
              </span>
              <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-0.5">
                {settings.companyName} Engineering HQ
              </h3>
            </div>
            
            <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
              {settings.responseTimeNotice || 'We respond to all technical inquiries with a preliminary architectural assessment within 2 business hours.'}
            </p>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center gap-3 text-[#5a5953] dark:text-[#b4b2aa]">
                <div className="w-9 h-9 rounded-xl bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#dfb15b] shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-[#7d7c75] dark:text-[#85857e] block">GENERAL INQUIRIES</span>
                  <a href={`mailto:${settings.email}`} className="text-[#171714] dark:text-[#f5f4f0] hover:text-[#dfb15b] font-semibold break-all">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[#5a5953] dark:text-[#b4b2aa]">
                <div className="w-9 h-9 rounded-xl bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#dfb15b] shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-[#7d7c75] dark:text-[#85857e] block">SECURITY & VULNERABILITIES</span>
                  <a href={`mailto:${settings.securityEmail}`} className="text-[#171714] dark:text-[#f5f4f0] hover:text-[#dfb15b] font-semibold break-all">
                    {settings.securityEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[#5a5953] dark:text-[#b4b2aa]">
                <div className="w-9 h-9 rounded-xl bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#dfb15b] shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-[#7d7c75] dark:text-[#85857e] block">DIRECT PHONE / WHATSAPP</span>
                  <a href={`tel:${settings.phone}`} className="text-[#171714] dark:text-[#f5f4f0] hover:text-[#dfb15b] font-semibold">
                    {settings.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* DUAL OFFICE HUBS (UNIFIED CMS MANAGED) */}
            <div className="pt-6 border-t border-[#dfddd4] dark:border-[#282a29] space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#dfb15b] font-bold block">
                {offices.sectionTitle || 'Regional Hubs & Offices'}
              </span>

              {/* Primary Head Office */}
              <div className="p-4 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 size={15} className="text-[#dfb15b]" />
                    <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{agraTitle}</span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold uppercase">{agraBadge}</span>
                </div>
                <div className="text-xs text-[#5a5953] dark:text-[#b4b2aa] space-y-1">
                  {agraAddress && (
                    <p className="flex items-start gap-1.5 font-mono text-[11px]">
                      <MapPin size={13} className="text-[#dfb15b] shrink-0 mt-0.5" />
                      <span>{agraAddress}</span>
                    </p>
                  )}
                  {agraHours && (
                    <p className="flex items-center gap-1.5 font-mono text-[11px]">
                      <Clock size={13} className="text-[#dfb15b] shrink-0" />
                      <span>{agraHours}</span>
                    </p>
                  )}
                  {agraPhone && (
                    <p className="flex items-center gap-1.5 font-mono text-[11px]">
                      <Phone size={13} className="text-[#dfb15b] shrink-0" />
                      <a href={`tel:${agraPhone}`} className="hover:text-[#dfb15b]">{agraPhone}</a>
                    </p>
                  )}
                  {agraEmail && (
                    <p className="flex items-center gap-1.5 font-mono text-[11px]">
                      <Mail size={13} className="text-[#dfb15b] shrink-0" />
                      <a href={`mailto:${agraEmail}`} className="hover:text-[#dfb15b] break-all">{agraEmail}</a>
                    </p>
                  )}
                </div>
              </div>

              {/* Regional Branch Office */}
              {mathuraAddress && (
                <div className="p-4 rounded-xl bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Building2 size={15} className="text-[#dfb15b]" />
                      <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{mathuraTitle}</span>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/10 dark:bg-white/10 text-[#dfb15b] font-bold uppercase">{mathuraBadge}</span>
                  </div>
                  <div className="text-xs text-[#5a5953] dark:text-[#b4b2aa] space-y-1">
                    <p className="flex items-start gap-1.5 font-mono text-[11px]">
                      <MapPin size={13} className="text-[#dfb15b] shrink-0 mt-0.5" />
                      <span>{mathuraAddress}</span>
                    </p>
                    {mathuraHours && (
                      <p className="flex items-center gap-1.5 font-mono text-[11px]">
                        <Clock size={13} className="text-[#dfb15b] shrink-0" />
                        <span>{mathuraHours}</span>
                      </p>
                    )}
                    {mathuraPhone && (
                      <p className="flex items-center gap-1.5 font-mono text-[11px]">
                        <Phone size={13} className="text-[#dfb15b] shrink-0" />
                        <a href={`tel:${mathuraPhone}`} className="hover:text-[#dfb15b]">{mathuraPhone}</a>
                      </p>
                    )}
                    {mathuraEmail && (
                      <p className="flex items-center gap-1.5 font-mono text-[11px]">
                        <Mail size={13} className="text-[#dfb15b] shrink-0" />
                        <a href={`mailto:${mathuraEmail}`} className="hover:text-[#dfb15b] break-all">{mathuraEmail}</a>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#dfddd4] dark:border-[#282a29] text-[11px] font-mono text-[#7d7c75] dark:text-[#85857e]">
              <span className="text-[#dfb15b]">Canonical Production Origin: </span>
              <a href={settings.canonicalOrigin} className="hover:underline text-[#171714] dark:text-[#f5f4f0]">{settings.canonicalOrigin}</a>
            </div>
          </div>
        </div>

        {/* Contact Form (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl p-8 shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@enterprise.in"
                      className="w-full px-3.5 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Phone Number (WhatsApp)
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Apex Maritime / Independent"
                      className="w-full px-3.5 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Practice Area
                    </label>
                    <select
                      value={serviceInterested}
                      onChange={(e) => setServiceInterested(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none font-mono"
                    >
                      <option value="High-Performance Web Applications">Web Applications</option>
                      <option value="Cross-Platform Mobile App (iOS & Android)">Mobile Applications</option>
                      <option value="Autonomous AI Systems & Agents">AI Agents &amp; RAG</option>
                      <option value="Multi-Tenant PostgreSQL Architecture">Database &amp; RLS</option>
                      <option value="Turnkey SaaS Platforms">SaaS Platforms</option>
                      <option value="Architecture Review / Audit">System Architecture Audit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Budget Scale
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none font-mono"
                    >
                      <option value="₹25,000 – ₹60,000">₹25,000 – ₹60,000 (INR)</option>
                      <option value="₹60,000 – ₹1,50,000">₹60,000 – ₹1,50,000 (INR)</option>
                      <option value="₹1,50,000 – ₹3,50,000">₹1,50,000 – ₹3,50,000 (INR)</option>
                      <option value="$1,500 – $5,000">$1,500 – $5,000 (USD)</option>
                      <option value="$5,000 – $15,000">$5,000 – $15,000 (USD)</option>
                      <option value="$15,000+">$15,000+ (Enterprise)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                      Timeline Target
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none font-mono"
                    >
                      <option value="Urgent (1–2 Weeks)">Urgent (1–2 Weeks)</option>
                      <option value="Standard (2–4 Weeks)">Standard (2–4 Weeks)</option>
                      <option value="Flexible (4–8 Weeks)">Flexible (4–8 Weeks)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7d7c75] dark:text-[#85857e] mb-1">
                    System Architecture Requirements *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your product goals, required user volume, existing stack, and specific engineering targets..."
                    className="w-full px-3.5 py-2.5 bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
                    <ShieldCheck size={14} className="text-[#dfb15b]" />
                    <span>Protected by Bilateral Mutual NDA</span>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send size={13} />
                    <span>Dispatch Discovery Request</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">
                  Engineering Discovery Dispatched
                </h3>
                <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa] max-w-md mx-auto leading-relaxed">
                  Your specifications have been routed to our Lead Systems Architects. Automatic confirmation and lead details have been dispatched to the platform command desk.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl bg-[#eeece5] dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282a29] text-xs font-mono text-[#171714] dark:text-[#f5f4f0]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

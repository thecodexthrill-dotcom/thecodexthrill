"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { VerificationRecord } from '@/types/company';
import { 
  Building2, 
  Layers, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  LifeBuoy, 
  Download, 
  ArrowRight,
  ExternalLink,
  Terminal,
  Plus,
  Send,
  MessageSquare,
  Globe,
  ArrowUpRight,
  Sun,
  Moon,
  LogOut,
  LayoutDashboard,
  Lock
} from 'lucide-react';

export const PortalPage: React.FC = () => {
  const { 
    currentUser, 
    setCurrentTab, 
    verifications, 
    submitLead, 
    showToast,
    theme,
    toggleTheme,
    logout,
    updateUserPassword,
    settings
  } = useCompany();

  // Active sub-tab in Client Portal
  const [activePortalTab, setActivePortalTab] = useState<'overview' | 'sprints' | 'verifications' | 'artifacts' | 'support' | 'settings'>('overview');

  // Change Password state
  const [portalNewPassword, setPortalNewPassword] = useState('');
  const [portalConfirmPassword, setPortalConfirmPassword] = useState('');
  const [portalPasswordLoading, setPortalPasswordLoading] = useState(false);
  const [portalPasswordMsg, setPortalPasswordMsg] = useState('');

  const handlePortalChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPortalPasswordMsg('');
    if (portalNewPassword.length < 8) {
      setPortalPasswordMsg('Password must be at least 8 characters long.');
      return;
    }
    if (portalNewPassword !== portalConfirmPassword) {
      setPortalPasswordMsg('Passwords do not match.');
      return;
    }
    setPortalPasswordLoading(true);
    try {
      const res = await updateUserPassword(portalNewPassword);
      if (res.success) {
        setPortalNewPassword('');
        setPortalConfirmPassword('');
        setPortalPasswordMsg('Password updated successfully in Supabase.');
        showToast('Password updated successfully.');
      } else {
        setPortalPasswordMsg(res.error || 'Failed to update password.');
      }
    } catch (err: any) {
      setPortalPasswordMsg(err?.message || 'Failed to update password.');
    } finally {
      setPortalPasswordLoading(false);
    }
  };

  // Support Ticket Modal
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketType, setTicketType] = useState('Feature Scope Request');
  const [ticketPriority, setTicketPriority] = useState('High');
  const [ticketMessage, setTicketMessage] = useState('');

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#f6f4ee] dark:bg-[#080909]">
        <div className="max-w-md w-full p-8 bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#24292d] rounded-2xl text-center space-y-4 shadow-xl">
          <ShieldCheck size={36} className="text-[#dfb15b] mx-auto" />
          <h2 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0]">Client Portal Authentication Required</h2>
          <p className="text-xs text-[#68675f] dark:text-[#8e908f] font-mono leading-relaxed">
            Please sign in with your verified client or organization credentials to access project milestones, deliverables, and support tickets.
          </p>
          <button
            onClick={() => setCurrentTab('login')}
            className="w-full py-2.5 bg-[#dfb15b] text-[#080909] font-bold text-xs rounded-xl hover:bg-[#f4cc82] font-mono shadow-sm"
          >
            Sign In to Portal
          </button>
        </div>
      </div>
    );
  }

  const orgName = currentUser.orgName || 'Enterprise Partner Client';

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) {
      showToast('Subject and description are required.');
      return;
    }

    submitLead({
      clientName: currentUser.fullName,
      email: currentUser.email,
      phone: settings.phone || 'Not provided',
      company: orgName,
      serviceInterested: `[PORTAL TICKET: ${ticketPriority}] ${ticketSubject}`,
      budgetRange: 'Active Enterprise Retainer',
      timeline: 'Immediate SLA Sprint',
      message: ticketMessage
    });

    setTicketModalOpen(false);
    setTicketSubject('');
    setTicketMessage('');
    showToast('Support ticket dispatched to dedicated engineering pod.');
  };

  const portalNavItems = [
    { id: 'overview', label: 'Project Overview', icon: LayoutDashboard },
    { id: 'sprints', label: 'Active Sprints (Sprint #4)', icon: Layers },
    { id: 'verifications', label: 'Deliverable Verification', icon: ShieldCheck },
    { id: 'artifacts', label: 'Engineering Artifacts', icon: FileText },
    { id: 'support', label: 'SLA Support Desk', icon: LifeBuoy },
    { id: 'settings', label: 'Security & Settings', icon: Lock }
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f6f4ee] dark:bg-[#080909] text-[#171714] dark:text-[#f5f4f0] transition-colors duration-200">
      
      {/* ========================================================= */}
      {/* 1. CLIENT PORTAL SIDEBAR */}
      {/* ========================================================= */}
      <aside className="w-full lg:w-64 bg-white dark:bg-[#0c0e10] border-r border-[#dfddd4] dark:border-[#22272a] flex flex-col justify-between shrink-0 shadow-sm z-30">
        
        {/* Top Lockup */}
        <div className="p-5 space-y-6">
          
          {/* Org Lockup */}
          <div className="flex items-center justify-between pb-4 border-b border-[#dfddd4] dark:border-[#1e2326]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b] shrink-0">
                <Building2 size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold tracking-tight text-[#171714] dark:text-[#f5f4f0] truncate">
                  {orgName}
                </h3>
                <span className="text-[10px] block font-mono text-[#68675f] dark:text-[#8e908f] uppercase tracking-wider">
                  Client Portal
                </span>
              </div>
            </div>

            {/* Quick Theme Toggle in Sidebar */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg bg-[#f0ede6] dark:bg-[#15181a] border border-[#dfddd4] dark:border-[#262b2f] flex items-center justify-center text-[#68675f] dark:text-[#b4b2aa] hover:text-[#dfb15b] transition-colors shrink-0"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <span className="text-[10px] font-mono uppercase text-[#8e908f] tracking-wider px-3 block mb-2 font-semibold">
              Project Spaces
            </span>

            {portalNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePortalTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePortalTab(item.id as any)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-mono transition-all text-left ${
                    isActive
                      ? 'bg-[#dfb15b] text-[#080909] font-bold shadow-sm'
                      : 'text-[#68675f] dark:text-[#b4b2aa] hover:bg-[#f0ede6] dark:hover:bg-[#14181a] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-[#080909]' : 'text-[#dfb15b]'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Active User Card, Return to Website & Logout */}
        <div className="p-4 border-t border-[#dfddd4] dark:border-[#1e2326] space-y-3 bg-[#faf9f5] dark:bg-[#0a0c0e]">
          
          <div className="p-2.5 rounded-xl bg-white dark:bg-[#131618] border border-[#dfddd4] dark:border-[#22272a] flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#dfb15b] text-[#080909] font-bold text-xs flex items-center justify-center font-mono shrink-0">
                {currentUser.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#171714] dark:text-[#f5f4f0] truncate">
                  {currentUser.fullName}
                </p>
                <span className="text-[10px] font-mono text-[#dfb15b] block truncate">
                  {currentUser.role}
                </span>
              </div>
            </div>

            {currentUser.mfaVerified && (
              <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-1 py-0.2 rounded border border-emerald-500/20 shrink-0">
                MFA
              </span>
            )}
          </div>

          <div className="space-y-1">
            <button
              onClick={() => setCurrentTab('home')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#f0ede6] dark:hover:bg-[#14181a] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-[#dfb15b]" />
                <span>View Public Website</span>
              </div>
              <ArrowUpRight size={13} />
            </button>

            <button
              onClick={() => logout()}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut size={14} />
              <span>Sign Out Session</span>
            </button>
          </div>

        </div>

      </aside>

      {/* ========================================================= */}
      {/* 2. MAIN CLIENT WORKSPACE CONTENT */}
      {/* ========================================================= */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-[#0e1012]/95 backdrop-blur-md border-b border-[#dfddd4] dark:border-[#22272a] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">
                {orgName} Project Portal
              </h2>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                SLA Tier: Enterprise Priority (&lt; 15m)
              </span>
            </div>
            <p className="text-xs text-[#68675f] dark:text-[#8e908f] font-mono mt-0.5">
              Authorized Session: <strong className="text-[#171714] dark:text-[#f5f4f0]">{currentUser.fullName}</strong> ({currentUser.email})
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCurrentTab('verify')}
              className="px-3.5 py-2 bg-[#f0ede6] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#2b3135] text-xs font-mono text-[#dfb15b] rounded-xl hover:border-[#dfb15b] flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck size={14} />
              <span>Verify Hashes</span>
            </button>

            <button
              onClick={() => setTicketModalOpen(true)}
              className="px-4 py-2 bg-[#dfb15b] text-[#080909] font-bold rounded-xl text-xs font-mono hover:bg-[#f4cc82] flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Plus size={14} />
              <span>Open Support Ticket</span>
            </button>
          </div>
        </header>

        {/* Workspace Body */}
        <div className="p-6 space-y-6">

          {activePortalTab === 'settings' ? (
            <div className="space-y-6 max-w-2xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8e908f] block">ACCOUNT SECURITY</span>
                <h2 className="text-xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Security & Account Password</h2>
                <p className="text-xs text-[#68675f] dark:text-[#8e908f] font-mono mt-1">
                  Manage your credentials. Passwords are encrypted with bcrypt and committed directly to Supabase Auth.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#22272a] rounded-2xl p-6 shadow-sm space-y-4">
                <form onSubmit={handlePortalChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8e908f] mb-1">
                      Authenticated Account
                    </label>
                    <input
                      type="text"
                      disabled
                      value={currentUser.email}
                      className="w-full px-3.5 py-2.5 bg-[#f0ede6] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#262b2f] rounded-xl text-xs font-mono text-[#8e908f]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8e908f] mb-1">
                        New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={portalNewPassword}
                        onChange={(e) => setPortalNewPassword(e.target.value)}
                        placeholder="Min. 8 characters"
                        className="w-full px-3.5 py-2.5 bg-[#faf9f5] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#262b2f] rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8e908f] mb-1">
                        Confirm New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={portalConfirmPassword}
                        onChange={(e) => setPortalConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        className="w-full px-3.5 py-2.5 bg-[#faf9f5] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#262b2f] rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  {portalPasswordMsg && (
                    <div className={`p-3 rounded-xl text-xs font-mono flex items-center gap-2 ${
                      portalPasswordMsg.includes('success')
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/10 border border-rose-500/30 text-rose-500'
                    }`}>
                      <ShieldCheck size={14} className="shrink-0" />
                      <span>{portalPasswordMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={portalPasswordLoading}
                    className="px-5 py-2.5 bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs rounded-xl font-mono transition-all disabled:opacity-50"
                  >
                    {portalPasswordLoading ? 'Updating Password in Supabase...' : 'Save New Password'}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <>
              {/* Sprints & Milestones */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Cols */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Sprint 4 Deliverables */}
              <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#24292d] rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between pb-3 border-b border-[#dfddd4] dark:border-[#24292d]">
                  <div className="flex items-center gap-2">
                    <Layers size={16} className="text-[#dfb15b]" />
                    <h3 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] uppercase font-mono tracking-wider">
                      Active Sprint Deliverables (Sprint #4)
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-semibold">
                    78% Complete · On Schedule
                  </span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-mono text-[#68675f] dark:text-[#8e908f]">
                    <span>Sprint Milestone Target: Release Candidate RC-2</span>
                    <span className="text-[#dfb15b] font-bold">78%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#f0ede6] dark:bg-[#181b1d] rounded-full overflow-hidden">
                    <div className="h-full bg-[#dfb15b] rounded-full transition-all duration-500" style={{ width: '78%' }} />
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="p-3.5 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">PostgreSQL Row Level Security Isolation Suite</h4>
                      <p className="text-[11px] text-[#68675f] dark:text-[#8e908f] mt-0.5">Automated penetration testing across tenant boundaries</p>
                    </div>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold shrink-0">
                      <CheckCircle2 size={14} />
                      <span>Completed</span>
                    </span>
                  </div>

                  <div className="p-3.5 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">Autonomous Document Parsing Agent Pipeline</h4>
                      <p className="text-[11px] text-[#68675f] dark:text-[#8e908f] mt-0.5">Gemini 3.8 Flash structured JSON extraction with schema guards</p>
                    </div>
                    <span className="text-xs font-mono text-amber-500 flex items-center gap-1 font-semibold shrink-0">
                      <Clock size={14} />
                      <span>In Review (QA)</span>
                    </span>
                  </div>

                  <div className="p-3.5 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">Client Dashboard Telemetry & Real-Time Webhooks</h4>
                      <p className="text-[11px] text-[#68675f] dark:text-[#8e908f] mt-0.5">Edge notification delivery and HMAC signature verification</p>
                    </div>
                    <span className="text-xs font-mono text-[#68675f] dark:text-[#8e908f] flex items-center gap-1 shrink-0">
                      <Clock size={14} />
                      <span>Scheduled Sprint #5</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Signed Deliverables */}
              <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#24292d] rounded-2xl p-6 space-y-4 shadow-sm">
                <h3 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] uppercase font-mono tracking-wider flex items-center gap-2">
                  <Terminal size={15} className="text-[#dfb15b]" />
                  <span>Signed Deliverable Verification Records</span>
                </h3>

                <div className="space-y-2.5">
                  {verifications.slice(0, 3).map((v: VerificationRecord) => (
                    <div key={v.id} className="p-3.5 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#dfb15b]">{v.verificationCode}</span>
                        <h5 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] mt-0.5">{v.projectTitle}</h5>
                        <p className="text-[11px] font-mono text-[#68675f] dark:text-[#8e908f]">Hash: {v.cryptographicHash.substring(0, 24)}...</p>
                      </div>
                      <button
                        onClick={() => setCurrentTab('verify')}
                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#181b1e] border border-[#dfddd4] dark:border-[#2b3135] text-xs font-mono text-[#171714] dark:text-[#f5f4f0] hover:text-[#dfb15b] self-start sm:self-center transition-colors"
                      >
                        Verify Certificate →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Artifacts & SLA Support */}
            <div className="space-y-6">
              
              {/* Engineering Artifacts */}
              <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#24292d] rounded-2xl p-6 space-y-4 shadow-sm">
                <h3 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] uppercase font-mono tracking-wider flex items-center gap-2">
                  <FileText size={15} className="text-[#dfb15b]" />
                  <span>Engineering Artifacts</span>
                </h3>

                <div className="space-y-2 text-xs font-mono">
                  <div className="p-3 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#171714] dark:text-[#f5f4f0]">System_Architecture_v2.pdf</p>
                      <span className="text-[10px] text-[#68675f] dark:text-[#8e908f]">2.4 MB · Signed by Architect</span>
                    </div>
                    <Download size={15} className="text-[#dfb15b] cursor-pointer hover:scale-110 transition-transform" />
                  </div>

                  <div className="p-3 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#171714] dark:text-[#f5f4f0]">OpenAPI_Spec_v1.4.json</p>
                      <span className="text-[10px] text-[#68675f] dark:text-[#8e908f]">840 KB · REST Endpoints</span>
                    </div>
                    <Download size={15} className="text-[#dfb15b] cursor-pointer hover:scale-110 transition-transform" />
                  </div>

                  <div className="p-3 bg-[#f8f7f4] dark:bg-[#131618] border border-[#dfddd4] dark:border-[#222628] rounded-xl flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#171714] dark:text-[#f5f4f0]">Security_Audit_Report.pdf</p>
                      <span className="text-[10px] text-[#68675f] dark:text-[#8e908f]">1.8 MB · Clean Penetration Test</span>
                    </div>
                    <Download size={15} className="text-[#dfb15b] cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Dedicated SLA Support */}
              <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#24292d] rounded-2xl p-6 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-[#dfb15b]">
                  <LifeBuoy size={16} />
                  <h4 className="text-xs font-mono uppercase font-bold">Dedicated SLA Support</h4>
                </div>
                <p className="text-xs text-[#68675f] dark:text-[#8e908f] leading-relaxed">
                  Your tier includes 24/7 dedicated principal engineer access with guaranteed &lt; 15 minute response SLA.
                </p>
                <div className="pt-2 flex flex-col gap-1 text-xs font-mono">
                  <a
                    href={`mailto:${settings.supportEmail || settings.email}`}
                    className="text-[#dfb15b] hover:underline"
                  >
                    {settings.supportEmail || settings.email}
                  </a>
                  <span className="text-[#68675f] dark:text-[#8e908f]">{settings.phone} (Priority Desk)</span>
                </div>
              </div>

            </div>

          </div>
          </>
          )}

        </div>

      </main>

      {/* ========================================================= */}
      {/* 3. MODAL: SUBMIT SUPPORT TICKET */}
      {/* ========================================================= */}
      {ticketModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#0e1012] border border-[#dfddd4] dark:border-[#dfb15b]/35 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] uppercase font-mono">
                Open Client SLA Support Ticket
              </h3>
              <button 
                onClick={() => setTicketModalOpen(false)}
                className="text-[#68675f] dark:text-[#8e908f] hover:text-black dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-[#68675f] dark:text-[#8e908f] block mb-1">Ticket Subject *</label>
                <input
                  type="text"
                  required
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="e.g. Add webhook endpoint for stripe events"
                  className="w-full bg-[#f8f7f4] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#2b3135] rounded-xl px-3 py-2 text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#68675f] dark:text-[#8e908f] block mb-1">Category</label>
                  <select
                    value={ticketType}
                    onChange={(e) => setTicketType(e.target.value)}
                    className="w-full bg-[#f8f7f4] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#2b3135] rounded-xl px-3 py-2 text-[#dfb15b]"
                  >
                    <option value="Feature Scope Request">Feature Request</option>
                    <option value="Security Inquiry">Security Inquiry</option>
                    <option value="Bug / Performance Fix">Bug Fix</option>
                    <option value="Infrastructure Change">Infrastructure</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#68675f] dark:text-[#8e908f] block mb-1">Priority</label>
                  <select
                    value={ticketPriority}
                    onChange={(e) => setTicketPriority(e.target.value)}
                    className="w-full bg-[#f8f7f4] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#2b3135] rounded-xl px-3 py-2 text-[#dfb15b]"
                  >
                    <option value="Critical">Critical (&lt; 15m)</option>
                    <option value="High">High (&lt; 1h)</option>
                    <option value="Normal">Normal (&lt; 4h)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#68675f] dark:text-[#8e908f] block mb-1">Detailed Requirements *</label>
                <textarea
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Describe your request, environment specifications, or deliverable criteria..."
                  className="w-full bg-[#f8f7f4] dark:bg-[#14181a] border border-[#dfddd4] dark:border-[#2b3135] rounded-xl px-3 py-2 text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTicketModalOpen(false)}
                  className="px-3.5 py-2 bg-[#f0ede6] dark:bg-[#14181a] text-[#68675f] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] rounded-xl text-xs font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#dfb15b] text-[#080909] font-bold rounded-xl text-xs font-mono hover:bg-[#f4cc82]"
                >
                  Dispatch Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

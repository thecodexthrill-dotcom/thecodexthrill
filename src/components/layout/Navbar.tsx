"use client";

import React, { useState, useEffect } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { MegaMenuDropdown } from './MegaMenuDropdown';
import { NavigationTab } from '@/types/company';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Moon, 
  Sun, 
  Terminal, 
  ArrowUpRight, 
  LogOut, 
  Sparkles, 
  Lock, 
  User, 
  ShieldCheck, 
  Building2 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentTab,
    setCurrentTab,
    announcement,
    megaMenu,
    theme,
    toggleTheme,
    currentUser,
    logout,
    canAccessAdmin,
    canAccessPortal
  } = useCompany();

  const [mounted, setMounted] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (tab: NavigationTab) => mounted && currentTab === tab;

  const handleNavClick = (tab: NavigationTab) => {
    setCurrentTab(tab);
    setActiveMegaCategory(null);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Dynamic Announcement Bar (Controlled by Super Admin CMS) */}
      {announcement.enabled && (
        <div className="bg-[#1a1c1d] dark:bg-[#101212] text-[#f5f4f0] border-b border-[#dfddd4] dark:border-[#282a29] text-xs py-2 px-4 transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#dfb15b]/15 text-[#dfb15b] border border-[#dfb15b]/30 shrink-0 font-semibold">
                <Sparkles size={11} />
                {announcement.badge}
              </span>
              <p className="truncate text-[12px] text-[#b4b2aa] dark:text-[#b4b2aa]">
                {announcement.text}
              </p>
            </div>
            {announcement.linkText && (
              <button
                onClick={() => handleNavClick(announcement.linkTab)}
                className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-[#dfb15b] hover:text-[#f4cc82] shrink-0 font-medium group underline-offset-4 hover:underline"
              >
                <span>{announcement.linkText}</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Navigation Bar */}
      <nav className="relative bg-white/95 dark:bg-[#080909]/95 backdrop-blur-xl border-b border-[#dfddd4] dark:border-[#282a29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* TheCodexThrill Official Brand Lockup */}
            <div 
              role="button"
              tabIndex={0}
              aria-label="TheCodexThrill Home"
              onClick={() => handleNavClick('home')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNavClick('home');
                }
              }}
              className="flex items-center gap-3.5 cursor-pointer group shrink-0"
            >
              {/* Official TheCodexThrill Monogram Mark */}
              <div className="relative w-10 h-10 flex items-center justify-center">
                <svg width="36" height="36" viewBox="0 0 96 96" fill="none" className="transition-transform group-hover:scale-105 duration-200">
                  <defs>
                    <linearGradient id="navbar-gold-gradient" x1="19" y1="18" x2="76" y2="80" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F2C777" />
                      <stop offset="1" stopColor="#A96E24" />
                    </linearGradient>
                  </defs>
                  <path d="M12 21h47L46 35H25v40H12V21Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
                  <path d="M53 15h27L58 37v37L44 87V39l9-9V15Z" fill="url(#navbar-gold-gradient)" />
                  <path d="M62 20h22L67 37l18 20H63L49 42l13-13V20Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
                  <path d="m66 43 8-8m-8 8 8 8m11-16-8 8 8 8" stroke="url(#navbar-gold-gradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Official Brand Typography */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold tracking-tight text-[#171714] dark:text-[#f5f4f0]">
                    The<span className="text-[#dfb15b]">Codex</span>Thrill
                  </span>
                  <span className="text-[10px] text-[#dfb15b] font-mono align-top">™</span>
                </div>
                <span className="text-[9px] tracking-wider font-mono uppercase text-[#68675f] dark:text-[#85857e] hidden xl:block">
                  Build · Innovate · Deploy · Scale
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links & Mega Menus (Clean & Ordered Sequence) */}
            <div className="hidden lg:flex items-center gap-1">
              
              {/* Home */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('home') ? 'page' : undefined}
                onClick={() => handleNavClick('home')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('home') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                Home
              </button>

              {/* About */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('about') ? 'page' : undefined}
                onClick={() => handleNavClick('about')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('about') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                About
              </button>

              {/* Unified Services Mega Menu Trigger */}
              <div 
                className="relative py-2"
                onMouseEnter={() => setActiveMegaCategory('services')}
              >
                <button
                  type="button"
                  suppressHydrationWarning
                  aria-expanded={Boolean(activeMegaCategory)}
                  aria-haspopup="menu"
                  aria-current={isActive('services') ? 'page' : undefined}
                  onClick={() => {
                    handleNavClick('services');
                    setActiveMegaCategory(activeMegaCategory ? null : 'services');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeMegaCategory || isActive('services')
                      ? 'text-[#dfb15b] bg-[#f0ede6] dark:bg-[#151818]' 
                      : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-200 ${activeMegaCategory ? 'rotate-180 text-[#dfb15b]' : ''}`} />
                </button>
              </div>

              {/* Work (Portfolio) */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('portfolio') ? 'page' : undefined}
                onClick={() => handleNavClick('portfolio')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('portfolio') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                Work
              </button>

              {/* Estimator */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('estimator') ? 'page' : undefined}
                onClick={() => handleNavClick('estimator')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('estimator') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                Estimator
              </button>

              {/* Verify */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('verify') ? 'page' : undefined}
                onClick={() => handleNavClick('verify')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('verify') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                Verify
              </button>

              {/* Contact */}
              <button
                type="button"
                suppressHydrationWarning
                aria-current={isActive('contact') ? 'page' : undefined}
                onClick={() => handleNavClick('contact')}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive('contact') 
                    ? 'text-[#dfb15b] font-semibold' 
                    : 'text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                }`}
              >
                Contact
              </button>
            </div>

            {/* Right Actions: Theme Toggle, User Profile or Sign In */}
            <div className="flex items-center gap-3">
              
              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle visual theme"
                aria-pressed={theme === 'dark'}
                className="w-9 h-9 rounded-lg bg-[#eeece5] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] flex items-center justify-center text-[#68675f] dark:text-[#b4b2aa] hover:text-[#dfb15b] transition-colors"
              >
                {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              </button>

              {/* Conditional Authentication State: Logged In vs Visitor */}
              {currentUser ? (
                /* Authenticated User Menu */
                <div className="relative">
                  <button
                    type="button"
                    aria-expanded={userDropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg bg-white dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/50 transition-all text-left"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#dfb15b] text-[#080909] font-bold text-xs flex items-center justify-center font-mono">
                      {currentUser.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div className="hidden sm:block text-left">
                      <p className="text-xs font-semibold text-[#171714] dark:text-[#f5f4f0] truncate max-w-[120px]">
                        {currentUser.fullName}
                      </p>
                      <p className="text-[10px] text-[#dfb15b] font-mono leading-none">
                        {currentUser.role}
                      </p>
                    </div>
                    <ChevronDown size={13} className="text-[#85857e]" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl shadow-2xl p-2 z-50 animate-in fade-in duration-150">
                      <div className="p-2.5 border-b border-[#dfddd4] dark:border-[#282a29] mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-[#dfb15b]/15 text-[#dfb15b] border border-[#dfb15b]/30 font-bold">
                            {currentUser.role}
                          </span>
                          {currentUser.mfaVerified && (
                            <span className="text-[10px] font-mono text-emerald-500">
                              AAL2 MFA
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] mt-1.5 truncate">
                          {currentUser.fullName}
                        </p>
                        <p className="text-[11px] text-[#68675f] dark:text-[#85857e] font-mono truncate">
                          {currentUser.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        {canAccessAdmin ? (
                          <button
                            onClick={() => handleNavClick('admin')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] hover:bg-[#f0ede6] dark:hover:bg-[#151818] flex items-center gap-2 transition-colors"
                          >
                            <Terminal size={14} className="text-[#dfb15b]" />
                            <span>Super Admin Console</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleNavClick('portal')}
                            className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] hover:bg-[#f0ede6] dark:hover:bg-[#151818] flex items-center gap-2 transition-colors"
                          >
                            <Building2 size={14} className="text-[#dfb15b]" />
                            <span>Client Organization Portal</span>
                          </button>
                        )}

                        <button
                          onClick={() => handleNavClick('verify')}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-[#68675f] dark:text-[#b4b2aa] hover:bg-[#f0ede6] dark:hover:bg-[#151818] flex items-center gap-2 transition-colors"
                        >
                          <ShieldCheck size={14} />
                          <span>Deliverable Verification</span>
                        </button>
                      </div>

                      <div className="pt-1 mt-1 border-t border-[#dfddd4] dark:border-[#282a29]">
                        <button
                          onClick={() => {
                            logout();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono text-rose-500 hover:bg-rose-500/10 flex items-center gap-2 transition-colors"
                        >
                          <LogOut size={14} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Unauthenticated Visitor Actions */
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleNavClick('login')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-mono text-[#171714] dark:text-[#f5f4f0] hover:text-[#dfb15b] transition-colors"
                  >
                    <Lock size={13} className="text-[#dfb15b]" />
                    <span>Sign In</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('estimator')}
                    className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-gold-subtle"
                  >
                    Get Started
                  </button>
                </div>
              )}

              {/* Mobile Menu Hamburger */}
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-[#68675f] dark:text-[#b4b2aa] hover:text-[#171714] dark:hover:text-[#f5f4f0] bg-[#eeece5] dark:bg-[#151818] min-w-[38px] min-h-[38px] flex items-center justify-center"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Mega Menu Floating Container (100% Solid & Centered) */}
        {activeMegaCategory && (
          <div 
            onMouseEnter={() => setActiveMegaCategory('services')}
            onMouseLeave={() => setActiveMegaCategory(null)}
          >
            <MegaMenuDropdown
              categories={megaMenu}
              activeCategoryId={activeMegaCategory}
              onClose={() => setActiveMegaCategory(null)}
            />
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-[#0c0e0e] border-b border-[#dfddd4] dark:border-[#282a29] px-4 pt-3 pb-6 space-y-3">
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'home' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#171714] dark:text-[#f5f4f0]'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'about' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                About Company
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'services' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                Services
              </button>
              <button
                onClick={() => handleNavClick('portfolio')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'portfolio' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                Work
              </button>
              <button
                onClick={() => handleNavClick('estimator')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'estimator' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                Estimator
              </button>
              <button
                onClick={() => handleNavClick('verify')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'verify' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                Verify Deliverables
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentTab === 'contact' ? 'text-[#dfb15b] font-semibold bg-[#f0ede6]/50 dark:bg-[#151818]' : 'text-[#68675f] dark:text-[#b4b2aa]'
                }`}
              >
                Contact
              </button>
            </div>

            <div className="pt-3 border-t border-[#dfddd4] dark:border-[#282a29] flex flex-col gap-2">
              {currentUser ? (
                <button
                  onClick={() => handleNavClick(canAccessAdmin ? 'admin' : 'portal')}
                  className="w-full py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] font-bold text-xs font-mono uppercase tracking-wider"
                >
                  Go to {canAccessAdmin ? 'Admin Workspace' : 'Client Portal'}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleNavClick('estimator')}
                    className="w-full py-2.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#080909] font-bold text-xs font-mono uppercase tracking-wider shadow-sm"
                  >
                    Get Started — Project Estimator
                  </button>
                  <button
                    onClick={() => handleNavClick('login')}
                    className="w-full py-2.5 rounded-lg bg-[#eeece5] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[#171714] dark:text-[#f5f4f0] font-bold text-xs font-mono uppercase tracking-wider hover:border-[#dfb15b]/40"
                  >
                    Platform Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

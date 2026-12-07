"use client";

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { CompanyProvider, useCompany } from '@/context/CompanyContext';
import { supabase } from '@/services/supabaseStorageService';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MfaModal } from '@/components/auth/MfaModal';
import { HomePage } from '@/components/pages/HomePage';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { CaseStudiesPage } from '@/components/pages/CaseStudiesPage';
import { CostEstimatorPage } from '@/components/pages/CostEstimatorPage';
import { VerificationPage } from '@/components/pages/VerificationPage';
import { AboutPage } from '@/components/pages/AboutPage';
import { ContactPage } from '@/components/pages/ContactPage';
import { AdminPage } from '@/components/pages/AdminPage';
import { PortalPage } from '@/components/pages/PortalPage';
import { LoginPage } from '@/components/pages/LoginPage';
import { CareersPage } from '@/components/pages/CareersPage';
import { NavigationTab } from '@/types/company';

interface TheCodexThrillAppProps {
  forcedTab?: NavigationTab;
  children?: React.ReactNode;
}

const AppContent: React.FC<{ forcedTab?: NavigationTab; children?: React.ReactNode }> = ({ forcedTab, children }) => {
  const { currentTab, setCurrentTab, toastMessage } = useCompany();
  const pathname = usePathname() || '/';

  useEffect(() => {
    if (forcedTab && forcedTab !== currentTab) {
      setCurrentTab(forcedTab);
    }
  }, [forcedTab]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [currentTab]);

  // Global password recovery and invitation token interceptor
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash || '';
    const search = window.location.search || '';
    const isRecovery = hash.includes('type=recovery') || 
                       search.includes('type=recovery') || 
                       (hash.includes('access_token=') && hash.includes('recovery'));

    if (isRecovery && window.location.pathname !== '/reset-password') {
      window.location.replace('/reset-password' + search + hash);
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        if (window.location.pathname !== '/reset-password') {
          window.location.replace('/reset-password');
        }
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const isAuthUtilityRoute =
    pathname === '/reset-password' ||
    pathname.startsWith('/invite/accept') ||
    pathname.startsWith('/mfa') ||
    pathname.startsWith('/bootstrap') ||
    pathname === '/access-denied' ||
    pathname === '/access-pending' ||
    pathname === '/setup-required';

  const isDashboardEnvironment =
    currentTab === 'admin' ||
    currentTab === 'portal' ||
    isAuthUtilityRoute;

  const renderActiveTab = () => {
    if (children) return children;

    switch (currentTab) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <CaseStudiesPage />;
      case 'estimator':
        return <CostEstimatorPage />;
      case 'verify':
        return <VerificationPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminPage />;
      case 'portal':
        return <PortalPage />;
      case 'login':
      case 'invite':
      case 'mfa':
        return <LoginPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4ee] dark:bg-[#080909] text-[#171714] dark:text-[#f5f4f0] font-sans selection:bg-[#dfb15b] selection:text-[#080909] transition-colors duration-200 overflow-x-hidden w-full max-w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#dfb15b] focus:text-[#080909] focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      {!isDashboardEnvironment && <Navbar />}
      
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
        {renderActiveTab()}
      </main>

      {!isDashboardEnvironment && <Footer />}
      
      <MfaModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#ffffff] dark:bg-[#101212] border border-[#dfb15b]/50 text-[#171714] dark:text-[#f5f4f0] text-xs font-mono px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 animate-in slide-in-from-bottom-3 duration-200"
        >
          <span className="w-2 h-2 rounded-full bg-[#dfb15b] animate-ping" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function TheCodexThrillApp({ forcedTab, children }: TheCodexThrillAppProps) {
  return (
    <CompanyProvider initialTab={forcedTab}>
      <AppContent forcedTab={forcedTab}>
        {children}
      </AppContent>
    </CompanyProvider>
  );
}

export default TheCodexThrillApp;

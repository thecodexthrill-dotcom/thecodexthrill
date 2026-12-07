"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  NavigationTab,
  AdminTab,
  UserRole,
  UserProfile,
  InvitationRecord,
  AuditLogItem,
  CompanySettings,
  AnnouncementBarConfig,
  HeroConfig,
  MegaMenuCategory,
  CompanyServiceItem,
  CaseStudyItem,
  VerificationRecord,
  TestimonialItem,
  TechStackItem,
  LeadItem,
  ClientAccount,
  ProjectItem,
  TaskItem,
  NotificationItem,
  BillingInvoice,
  SupportTicket,
  BlogArticle,
  FileAsset,
  MegaMenuItem,
  AboutContentConfig,
  LeadershipMember,
  EngineeringPillar,
  ComplianceItem,
  HeroSlide,
  WorkspaceTelemetry,
  ProcessStepItem,
  FaqItem,
  IndustryItem
} from '@/types/company';
import { companyStorageService } from '@/services/companyStorageService';
import {
  initialCompanySettings,
  initialAnnouncementBar,
  initialHeroConfig,
  initialHeroSlides,
  initialMegaMenuCategories,
  initialServices,
  initialCaseStudies,
  initialVerificationRecords,
  initialTestimonials,
  initialTechStack,
  initialLeads,
  initialAuditLogs,
  initialClients,
  initialProjects,
  initialTasks,
  initialNotifications,
  initialInvoices,
  initialSupportTickets,
  initialBlogArticles,
  initialFiles,
  initialAboutContent,
  initialProcessSteps,
  initialFaqs,
  initialIndustries
} from '@/data/companyInitialData';
import { leadEmailService } from '@/services/leadEmailService';
import { supabaseStorageService, supabase } from '@/services/supabaseStorageService';

interface CompanyContextType {
  currentTab: NavigationTab;
  setCurrentTab: (tab: NavigationTab) => void;
  activeAdminTab: AdminTab;
  setActiveAdminTab: (tab: AdminTab) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Authentication & RBAC
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  loginWithPassword: (email: string, password: string) => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  loginWithOAuth: (provider: 'google' | 'github') => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  registerClientAccount: (name: string, email: string, password: string, company: string) => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  logout: () => Promise<void>;
  verifyMfa: (code: string, factorId?: string) => Promise<{ success: boolean; error?: string }>;
  elevateCurrentUserMfa: () => Promise<void>;
  updateUserPassword: (newPassword: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  requestPasswordReset?: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  mfaModalOpen: boolean;
  setMfaModalOpen: (open: boolean) => void;
  authLoading: boolean;
  
  // Role checks
  isSuperAdmin: boolean;
  isPlatformAdmin: boolean;
  isDeveloper: boolean;
  isSupportStaff: boolean;
  isOrgOwner: boolean;
  isOrgAdmin: boolean;
  isProjectManager: boolean;
  isClientMember: boolean;
  isCustomer: boolean;
  isVisitor: boolean;
  canAccessAdmin: boolean;
  canAccessPortal: boolean;

  // Invitations
  invitations: InvitationRecord[];
  createInvitation: (email: string, role: UserRole) => Promise<boolean>;
  revokeInvitation: (id: string) => Promise<boolean>;
  resendInvitation: (id: string) => Promise<boolean>;

  // Audit Logs
  auditLogs: AuditLogItem[];
  addAuditLog: (action: string, details: string) => void;

  // Settings & CMS
  settings: CompanySettings;
  updateSettings: (s: CompanySettings) => void;

  announcement: AnnouncementBarConfig;
  updateAnnouncement: (a: AnnouncementBarConfig) => void;

  hero: HeroConfig;
  updateHero: (h: HeroConfig) => void;
  updateHeroStat: (id: string, stat: { label?: string; value?: string; suffix?: string }) => void;

  heroSlides: HeroSlide[];
  updateHeroSlide: (id: string, s: Partial<HeroSlide>) => void;
  addHeroSlide: (s: Omit<HeroSlide, 'id'>) => void;
  deleteHeroSlide: (id: string) => void;
  revokeUserAccess: (id: string, restore?: boolean) => Promise<boolean>;

  megaMenu: MegaMenuCategory[];
  updateMegaMenu: (m: MegaMenuCategory[]) => void;
  addMegaMenuItem: (categoryId: MegaMenuCategory['id'], item: Omit<MegaMenuItem, 'id' | 'category'>) => void;
  updateMegaMenuItem: (categoryId: MegaMenuCategory['id'], itemId: string, item: Partial<MegaMenuItem>) => void;
  deleteMegaMenuItem: (categoryId: MegaMenuCategory['id'], itemId: string) => void;

  services: CompanyServiceItem[];
  updateServices: (s: CompanyServiceItem[]) => void;
  addService: (s: Omit<CompanyServiceItem, 'id'>) => void;
  updateService: (id: string, s: Partial<CompanyServiceItem>) => void;
  deleteService: (id: string) => void;

  caseStudies: CaseStudyItem[];
  updateCaseStudies: (c: CaseStudyItem[]) => void;
  addCaseStudy: (c: Omit<CaseStudyItem, 'id'>) => void;
  updateCaseStudy: (id: string, c: Partial<CaseStudyItem>) => void;
  deleteCaseStudy: (id: string) => void;

  verifications: VerificationRecord[];
  updateVerifications: (v: VerificationRecord[]) => void;
  addVerification: (v: Omit<VerificationRecord, 'id' | 'cryptographicHash'>) => VerificationRecord;
  updateVerification: (id: string, v: Partial<VerificationRecord>) => void;
  deleteVerification: (id: string) => void;
  verifyCode: (code: string) => VerificationRecord | null;

  testimonials: TestimonialItem[];
  updateTestimonials: (t: TestimonialItem[]) => void;
  addTestimonial: (t: Omit<TestimonialItem, 'id'>) => void;
  updateTestimonial: (id: string, t: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;

  techStack: TechStackItem[];
  updateTechStack: (ts: TechStackItem[]) => void;
  addTechItem: (ts: Omit<TechStackItem, 'id'>) => void;
  updateTechItem: (id: string, ts: Partial<TechStackItem>) => void;
  deleteTechItem: (id: string) => void;

  processSteps: ProcessStepItem[];
  addProcessStep: (ps: Omit<ProcessStepItem, 'id'>) => void;
  updateProcessStep: (id: string, ps: Partial<ProcessStepItem>) => void;
  deleteProcessStep: (id: string) => void;

  faqs: FaqItem[];
  addFaq: (f: Omit<FaqItem, 'id'>) => void;
  updateFaq: (id: string, f: Partial<FaqItem>) => void;
  deleteFaq: (id: string) => void;

  industries: IndustryItem[];
  addIndustry: (ind: Omit<IndustryItem, 'id'>) => void;
  updateIndustry: (id: string, ind: Partial<IndustryItem>) => void;
  deleteIndustry: (id: string) => void;

  cmsHydrated: boolean;

  leads: LeadItem[];
  submitLead: (lead: Omit<LeadItem, 'id' | 'status' | 'submittedAt'>) => void;
  updateLead: (id: string, lead: Partial<LeadItem>) => void;
  updateLeadStatus: (id: string, status: LeadItem['status']) => void;
  deleteLead: (id: string) => void;
  resendLeadEmailNotification: (leadId: string) => Promise<boolean>;

  clients: ClientAccount[];
  addClient: (c: Omit<ClientAccount, 'id' | 'joinedDate'>) => void;
  updateClient: (id: string, c: Partial<ClientAccount>) => void;
  deleteClient: (id: string) => void;

  projects: ProjectItem[];
  addProject: (p: Omit<ProjectItem, 'id'>) => void;
  updateProject: (id: string, p: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  updateProjectProgress: (id: string, progress: number, status?: ProjectItem['status']) => void;

  tasks: TaskItem[];
  addTask: (t: Omit<TaskItem, 'id'>) => void;
  updateTask: (id: string, t: Partial<TaskItem>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;

  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAllNotifications: () => void;

  invoices: BillingInvoice[];
  addInvoice: (i: Omit<BillingInvoice, 'id'>) => void;
  updateInvoice: (id: string, i: Partial<BillingInvoice>) => void;
  deleteInvoice: (id: string) => void;

  supportTickets: SupportTicket[];
  addSupportTicket: (st: Omit<SupportTicket, 'id' | 'createdAt'>) => void;
  updateSupportTicket: (id: string, st: Partial<SupportTicket>) => void;
  deleteSupportTicket: (id: string) => void;

  blogArticles: BlogArticle[];
  addBlogArticle: (b: Omit<BlogArticle, 'id'>) => void;
  updateBlogArticle: (id: string, b: Partial<BlogArticle>) => void;
  deleteBlogArticle: (id: string) => void;

  files: FileAsset[];
  addFile: (f: Omit<FileAsset, 'id' | 'uploadedAt'>) => void;
  deleteFile: (id: string) => void;

  users: UserProfile[];
  usersLoading: boolean;
  refreshAdminUsers: () => Promise<void>;
  deleteUser: (id: string, confirmationEmail?: string, typedConfirmation?: string) => Promise<boolean>;
  updateUserRole: (userId: string, newRole: UserRole) => Promise<boolean>;
  updateUserProfile: (userId: string, fullName: string) => Promise<boolean>;

  aboutContent: AboutContentConfig;
  updateAboutContent: (a: AboutContentConfig) => void;
  updateLeadershipMember: (id: string, m: Partial<LeadershipMember>) => void;
  addLeadershipMember: (m: Omit<LeadershipMember, 'id'>) => void;
  deleteLeadershipMember: (id: string) => void;
  updatePillar: (id: string, p: Partial<EngineeringPillar>) => void;
  addPillar: (p: Omit<EngineeringPillar, 'id'>) => void;
  deletePillar: (id: string) => void;

  workspaceTelemetry: WorkspaceTelemetry | null;
  workspaceLoading: boolean;
  refreshAdminWorkspace: () => Promise<void>;

  toastMessage: string;
  showToast: (msg: string) => void;

  resetToDefaults: () => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const pathToState = (pathname: string): { tab: NavigationTab; adminTab: AdminTab } => {
  const clean = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/home') {
    return { tab: 'home', adminTab: 'overview' };
  }
  if (clean === '/about') {
    return { tab: 'about', adminTab: 'overview' };
  }
  if (clean === '/services') {
    return { tab: 'services', adminTab: 'overview' };
  }
  if (clean === '/portfolio' || clean === '/work' || clean === '/casestudies') {
    return { tab: 'portfolio', adminTab: 'overview' };
  }
  if (clean === '/estimator' || clean === '/estimate' || clean === '/cost-estimator') {
    return { tab: 'estimator', adminTab: 'overview' };
  }
  if (clean === '/verify') {
    return { tab: 'verify', adminTab: 'overview' };
  }
  if (clean === '/contact') {
    return { tab: 'contact', adminTab: 'overview' };
  }
  if (clean === '/portal') {
    return { tab: 'portal', adminTab: 'overview' };
  }
  if (clean === '/login') {
    return { tab: 'login', adminTab: 'overview' };
  }
  if (clean === '/invite') {
    return { tab: 'invite', adminTab: 'overview' };
  }
  if (clean === '/mfa') {
    return { tab: 'mfa', adminTab: 'overview' };
  }
  if (clean.startsWith('/admin')) {
    const segments = clean.split('/').filter(Boolean);
    const sub = segments[1];
    const validAdminTabs: AdminTab[] = [
      'overview', 'dashboard', 'leads', 'clients', 'projects', 'tasks',
      'team', 'roles', 'users', 'content', 'hero', 'blog', 'portfolio',
      'support', 'files', 'billing', 'analytics', 'notifications',
      'settings', 'audit', 'database', 'megamenu', 'services', 'verify'
    ];
    const adminTab = (validAdminTabs.includes(sub as AdminTab) ? sub : 'overview') as AdminTab;
    return { tab: 'admin', adminTab };
  }

  return { tab: 'home', adminTab: 'overview' };
};

export const stateToPath = (tab: NavigationTab, adminTab?: AdminTab): string => {
  if (tab === 'home') return '/';
  if (tab === 'admin') {
    if (adminTab && adminTab !== 'overview' && adminTab !== 'dashboard') {
      return `/admin/${adminTab}`;
    }
    return '/admin';
  }
  if (tab === 'portfolio') return '/portfolio';
  return `/${tab}`;
};

export const CompanyProvider: React.FC<{ initialTab?: NavigationTab; children: React.ReactNode }> = ({ initialTab, children }) => {
  const router = useRouter();
  const fallbackPath = initialTab ? (initialTab === 'home' ? '/' : `/${initialTab}`) : '/';
  const initialRoute = pathToState(fallbackPath);
  const [currentTab, setCurrentTabState] = useState<NavigationTab>(initialTab || initialRoute.tab);
  const [activeAdminTab, setActiveAdminTabState] = useState<AdminTab>(initialRoute.adminTab);

  useEffect(() => {
    if (initialTab && initialTab !== currentTab) {
      setCurrentTabState(initialTab);
    }
  }, [initialTab]);

  const setCurrentTab = (newTab: NavigationTab) => {
    setCurrentTabState(newTab);
    const targetPath = stateToPath(newTab, activeAdminTab);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      router.push(targetPath);
    }
  };

  const setActiveAdminTab = (newAdminTab: AdminTab) => {
    setActiveAdminTabState(newAdminTab);
    if (currentTab !== 'admin') {
      setCurrentTabState('admin');
    }
    const targetPath = stateToPath('admin', newAdminTab);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      router.push(targetPath);
    }
  };
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  
  // Authentication & RBAC (strictly resolved from Supabase session & database; zero localStorage or static users)
  const [currentUser, setCurrentUserState] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [mfaModalOpen, setMfaModalOpen] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState<boolean>(false);
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(initialAuditLogs);
  const [workspaceTelemetry, setWorkspaceTelemetry] = useState<WorkspaceTelemetry | null>(null);
  const [workspaceLoading, setWorkspaceLoading] = useState<boolean>(false);

  // CMS State (initialized with static defaults to prevent SSR/client mismatch)
  const [settings, setSettingsState] = useState<CompanySettings>(initialCompanySettings);
  const [announcement, setAnnouncementState] = useState<AnnouncementBarConfig>(initialAnnouncementBar);
  const [hero, setHeroState] = useState<HeroConfig>(initialHeroConfig);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(initialHeroSlides);
  const [megaMenu, setMegaMenuState] = useState<MegaMenuCategory[]>(initialMegaMenuCategories);
  const [services, setServicesState] = useState<CompanyServiceItem[]>(initialServices);
  const [caseStudies, setCaseStudiesState] = useState<CaseStudyItem[]>(initialCaseStudies);
  const [verifications, setVerificationsState] = useState<VerificationRecord[]>(initialVerificationRecords);
  const [testimonials, setTestimonialsState] = useState<TestimonialItem[]>(initialTestimonials);
  const [techStack, setTechStackState] = useState<TechStackItem[]>(initialTechStack);
  const [processSteps, setProcessStepsState] = useState<ProcessStepItem[]>(initialProcessSteps);
  const [faqs, setFaqsState] = useState<FaqItem[]>(initialFaqs);
  const [industries, setIndustriesState] = useState<IndustryItem[]>(initialIndustries);
  const [cmsHydrated, setCmsHydrated] = useState<boolean>(false);
  const [leads, setLeadsState] = useState<LeadItem[]>(initialLeads);
  const [clients, setClientsState] = useState<ClientAccount[]>(initialClients);
  const [projects, setProjectsState] = useState<ProjectItem[]>(initialProjects);
  const [tasks, setTasksState] = useState<TaskItem[]>(initialTasks);
  const [notifications, setNotificationsState] = useState<NotificationItem[]>(initialNotifications);
  const [invoices, setInvoicesState] = useState<BillingInvoice[]>(initialInvoices);
  const [supportTickets, setSupportTicketsState] = useState<SupportTicket[]>(initialSupportTickets);
  const [blogArticles, setBlogArticlesState] = useState<BlogArticle[]>(initialBlogArticles);
  const [files, setFilesState] = useState<FileAsset[]>(initialFiles);
  const [aboutContent, setAboutContentState] = useState<AboutContentConfig>(initialAboutContent);

  // Client hydration sync: load non-operational public CMS cache after mount and purge legacy operational/auth keys
  useEffect(() => {
    try {
      companyStorageService.clearLegacyAuthStorage();
      const savedTheme = companyStorageService.getTheme();
      if (savedTheme) setTheme(savedTheme);
      const savedSettings = companyStorageService.getSettings();
      if (savedSettings) setSettingsState(savedSettings);
      const savedAnnouncement = companyStorageService.getAnnouncement();
      if (savedAnnouncement) setAnnouncementState(savedAnnouncement);
      const savedHero = companyStorageService.getHero();
      if (savedHero) setHeroState(savedHero);
      const savedHeroSlides = companyStorageService.getHeroSlides();
      if (savedHeroSlides && savedHeroSlides.length > 0) setHeroSlides(savedHeroSlides);
      const savedMegaMenu = companyStorageService.getMegaMenu();
      if (savedMegaMenu && savedMegaMenu.length > 0) setMegaMenuState(savedMegaMenu);
      const savedServices = companyStorageService.getServices();
      if (savedServices && savedServices.length > 0) setServicesState(savedServices);
      const savedCaseStudies = companyStorageService.getCaseStudies();
      if (savedCaseStudies && savedCaseStudies.length > 0) setCaseStudiesState(savedCaseStudies);
      const savedVerifications = companyStorageService.getVerifications();
      if (savedVerifications && savedVerifications.length > 0) setVerificationsState(savedVerifications);
      const savedTestimonials = companyStorageService.getTestimonials();
      if (savedTestimonials && savedTestimonials.length > 0) setTestimonialsState(savedTestimonials);
      const savedTechStack = companyStorageService.getTechStack();
      if (savedTechStack && savedTechStack.length > 0) setTechStackState(savedTechStack);
      const savedAbout = companyStorageService.getAboutContent();
      if (savedAbout) setAboutContentState(savedAbout);
    } catch (e) {
      console.warn('Storage sync skipped during client bootstrap:', e);
    }
  }, []);

  const syncSupabaseSession = React.useCallback(async (): Promise<UserProfile | null> => {
    try {
      const res = await fetch('/api/auth/session', {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) {
        setCurrentUserState(null);
        return null;
      }
      const json = await res.json();
      if (json?.authenticated && json?.user) {
        const resolvedUser: UserProfile = {
          id: json.user.id,
          email: json.user.email,
          fullName: json.user.fullName,
          role: json.user.role,
          isSuperAdmin: Boolean(json.user.isSuperAdmin),
          platformRoles: Array.isArray(json.user.platformRoles) ? json.user.platformRoles : [],
          orgRoles: Array.isArray(json.user.orgRoles) ? json.user.orgRoles : [],
          orgName: json.user.orgName,
          mfaRequired: Boolean(json.user.mfaRequired),
          mfaVerified: Boolean(json.user.mfaVerified),
          mfaLevel: json.user.mfaLevel === 'aal2' ? 'aal2' : 'aal1',
          hasVerifiedTotp: Boolean(json.user.hasVerifiedTotp),
          createdAt: json.user.createdAt || new Date().toISOString().substring(0, 10),
        };
        setCurrentUserState(resolvedUser);
        if (resolvedUser.isSuperAdmin && resolvedUser.email) {
          setSettingsState(prev =>
            prev.superAdminEmail === resolvedUser.email
              ? prev
              : { ...prev, superAdminEmail: resolvedUser.email },
          );
        }
        return resolvedUser;
      }
      setCurrentUserState(null);
      return null;
    } catch (err) {
      console.warn('[CompanyContext] Supabase session sync skipped:', err);
      return null;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // Synchronize authenticated session, DB roles, and MFA assurance from Supabase server API
  useEffect(() => {
    let isSubscribed = true;

    void syncSupabaseSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event) => {
      if (!isSubscribed) return;
      if (event === 'SIGNED_OUT') {
        setCurrentUserState(null);
        setUsers([]);
        setInvitations([]);
        setLeadsState([]);
        setClientsState([]);
        setProjectsState([]);
        setTasksState([]);
        setInvoicesState([]);
        setSupportTicketsState([]);
        setNotificationsState([]);
        setFilesState([]);
        setBlogArticlesState([]);
        setAuditLogs([]);
        setWorkspaceTelemetry(null);
        setAuthLoading(false);
        return;
      }
      await syncSupabaseSession();
    });

    return () => {
      isSubscribed = false;
      subscription.unsubscribe();
    };
  }, [syncSupabaseSession]);

  const [toastMessage, setToastMessage] = useState('');

  // Sync theme class to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    companyStorageService.saveTheme(theme);
  }, [theme]);

  // Sync with browser back/forward and initial URL
  useEffect(() => {
    const handlePopState = () => {
      const route = pathToState(window.location.pathname);
      setCurrentTabState(route.tab);
      setActiveAdminTabState(route.adminTab);
    };

    window.addEventListener('popstate', handlePopState);

    // Normalize only legacy SPA alias paths; never overwrite standalone App Router routes like /reset-password or /invite/accept
    if (typeof window !== 'undefined') {
      const legacyAliasPaths = new Set([
        '/home',
        '/work',
        '/casestudies',
        '/estimate',
        '/cost-estimator',
        '/admin/dashboard',
        '/admin/users',
        '/admin/hero',
      ]);
      const normalizedPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      if (legacyAliasPaths.has(normalizedPath)) {
        const route = pathToState(normalizedPath);
        const canonical = stateToPath(route.tab, route.adminTab);
        if (window.location.pathname !== canonical) {
          window.history.replaceState({ tab: route.tab, adminTab: route.adminTab }, '', canonical);
        }
      }
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Real-Time Supabase Cloud Database Hydration & Multi-Device Sync
  useEffect(() => {
    let disposed = false;
    let unsubscribe: (() => void) | undefined;

    const hydrateFromSupabase = async () => {
      try {
        const cloudData = await supabaseStorageService.fetchAllModulesFromCloud();
        if (disposed) return;
        
        if (cloudData['company-settings'] && !cloudData['company-settings'].seeded) {
          setSettingsState(prev => ({ ...prev, ...cloudData['company-settings'] }));
          companyStorageService.saveSettings(cloudData['company-settings']);
        }
        if (cloudData['about-content'] && !cloudData['about-content'].seeded) {
          setAboutContentState(prev => ({ ...prev, ...cloudData['about-content'] }));
          companyStorageService.saveAboutContent(cloudData['about-content']);
        }
        if (cloudData['hero'] && !cloudData['hero'].seeded) {
          setHeroState(cloudData['hero']);
          companyStorageService.saveHero(cloudData['hero']);
        }
        if (Array.isArray(cloudData['hero-slides'])) {
          setHeroSlides(cloudData['hero-slides']);
          companyStorageService.saveHeroSlides(cloudData['hero-slides']);
        }
        if (Array.isArray(cloudData['services'])) {
          setServicesState(cloudData['services']);
          companyStorageService.saveServices(cloudData['services']);
        }
        if (Array.isArray(cloudData['case-studies'])) {
          setCaseStudiesState(cloudData['case-studies']);
          companyStorageService.saveCaseStudies(cloudData['case-studies']);
        }
        if (Array.isArray(cloudData['tech-stack'])) {
          setTechStackState(cloudData['tech-stack']);
          companyStorageService.saveTechStack(cloudData['tech-stack']);
        }
        if (Array.isArray(cloudData['process-steps'])) {
          setProcessStepsState(cloudData['process-steps']);
        }
        if (Array.isArray(cloudData['faqs'])) {
          setFaqsState(cloudData['faqs']);
        }
        if (Array.isArray(cloudData['industries'])) {
          setIndustriesState(cloudData['industries']);
        }
        if (Array.isArray(cloudData['testimonials'])) {
          setTestimonialsState(cloudData['testimonials']);
          companyStorageService.saveTestimonials(cloudData['testimonials']);
        }
        if (Array.isArray(cloudData['verifications'])) {
          setVerificationsState(cloudData['verifications']);
          companyStorageService.saveVerifications(cloudData['verifications']);
        }
        if (cloudData['announcement'] && !cloudData['announcement'].seeded) {
          setAnnouncementState(cloudData['announcement']);
          companyStorageService.saveAnnouncement(cloudData['announcement']);
        }
        if (Array.isArray(cloudData['megamenu'])) {
          setMegaMenuState(cloudData['megamenu']);
          companyStorageService.saveMegaMenu(cloudData['megamenu']);
        }
      } catch (err) {
        console.warn('[CompanyContext] Supabase cloud hydration fallback:', err);
      } finally {
        if (!disposed) setCmsHydrated(true);
      }

      if (disposed) return;

      // Realtime listener for public CMS modules across devices
      unsubscribe = supabaseStorageService.subscribeToCloudChanges((slug, content) => {
        if (!content) return;
        switch (slug) {
          case 'company-settings':
            setSettingsState(prev => ({ ...prev, ...content }));
            companyStorageService.saveSettings(content);
            break;
          case 'about-content':
            setAboutContentState(prev => ({ ...prev, ...content }));
            companyStorageService.saveAboutContent(content);
            break;
          case 'hero':
            setHeroState(content);
            companyStorageService.saveHero(content);
            break;
          case 'hero-slides':
            if (Array.isArray(content)) {
              setHeroSlides(content);
              companyStorageService.saveHeroSlides(content);
            }
            break;
          case 'services':
            if (Array.isArray(content)) {
              setServicesState(content);
              companyStorageService.saveServices(content);
            }
            break;
          case 'case-studies':
            if (Array.isArray(content)) {
              setCaseStudiesState(content);
              companyStorageService.saveCaseStudies(content);
            }
            break;
          case 'tech-stack':
            if (Array.isArray(content)) {
              setTechStackState(content);
              companyStorageService.saveTechStack(content);
            }
            break;
          case 'process-steps':
            if (Array.isArray(content)) {
              setProcessStepsState(content);
            }
            break;
          case 'faqs':
            if (Array.isArray(content)) {
              setFaqsState(content);
            }
            break;
          case 'industries':
            if (Array.isArray(content)) {
              setIndustriesState(content);
            }
            break;
          case 'testimonials':
            if (Array.isArray(content)) {
              setTestimonialsState(content);
              companyStorageService.saveTestimonials(content);
            }
            break;
          case 'verifications':
            if (Array.isArray(content)) {
              setVerificationsState(content);
              companyStorageService.saveVerifications(content);
            }
            break;
          case 'megamenu':
            if (Array.isArray(content)) {
              setMegaMenuState(content);
              companyStorageService.saveMegaMenu(content);
            }
            break;
          case 'announcement':
            setAnnouncementState(content);
            companyStorageService.saveAnnouncement(content);
            break;
        }
      });
    };

    hydrateFromSupabase();

    return () => {
      disposed = true;
      if (unsubscribe) unsubscribe();
    };
  }, [currentUser?.id, currentUser?.mfaLevel]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const setCurrentUser = (user: UserProfile | null) => {
    setCurrentUserState(user);
  };

  const cmsSaveTimersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const persistCloudModule = (
    slug: string,
    title: string,
    data: unknown,
    successToast?: string,
    immediate = false,
  ) => {
    const flush = () => {
      void supabaseStorageService.saveModuleToCloud(slug, title, data).then((res) => {
        if (!res.ok) {
          showToast(res.error || `Failed to save ${title} to Supabase.`);
        } else if (successToast) {
          showToast(successToast);
        }
      });
    };

    if (cmsSaveTimersRef.current[slug]) {
      clearTimeout(cmsSaveTimersRef.current[slug]);
    }
    if (immediate) {
      flush();
      return;
    }
    cmsSaveTimersRef.current[slug] = setTimeout(flush, 350);
  };

  const addAuditLog = (action: string, details: string) => {
    const newLog: AuditLogItem = {
      id: `audit-${Date.now()}`,
      action,
      actorEmail: currentUser ? currentUser.email : 'visitor@public.thecodexthrill.com',
      actorRole: currentUser ? currentUser.role : 'Visitor',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: 'Supabase TLS',
      details
    };
    const updated = [newLog, ...auditLogs].slice(0, 100);
    setAuditLogs(updated);
    companyStorageService.saveAuditLogs(updated);
  };

  const loginWithPassword = async (email: string, password: string): Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }> => {
    const cleanEmail = email.trim().toLowerCase();

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: password
      });

      if (error) {
        return { 
          success: false, 
          error: error.message === 'Invalid login credentials'
            ? 'Invalid email or password. If you have not set a password yet, please click "Forgot password?" to set your private password.'
            : error.message 
        };
      }

      if (data?.user) {
        const resolved = await syncSupabaseSession();
        if (!resolved) {
          return { success: false, error: 'Authentication could not establish a verified workspace session.' };
        }

        if (resolved.mfaRequired && !resolved.mfaVerified) {
          setMfaModalOpen(true);
          addAuditLog('MFA_CHALLENGE_TRIGGERED', `User ${resolved.email} password authenticated. AAL2 6-digit MFA challenge triggered.`);
          showToast('Password verified. Complete 6-digit authenticator MFA to continue.');
          return { success: true };
        }

        const isAdminRole = Boolean(
          resolved.isSuperAdmin ||
          ['Platform Admin', 'Developer', 'Support Staff'].includes(resolved.role)
        );
        const isPortalRole = Boolean(
          ['Organization Owner', 'Organization Admin', 'Project Manager', 'Client Member'].includes(resolved.role)
        );

        if (!isAdminRole && !isPortalRole) {
          if (typeof window !== 'undefined') {
            window.location.assign('/auth/continue');
          }
          return { success: true };
        }

        addAuditLog('USER_PASSWORD_LOGIN', `User ${resolved.email} authenticated via Supabase as ${resolved.role}.`);
        showToast(`Authenticated: Welcome back, ${resolved.fullName}!`);

        const dest: NavigationTab = isAdminRole ? 'admin' : 'portal';
        setCurrentTab(dest);
        return { success: true, redirectTo: dest };
      }

      return { success: false, error: 'Authentication could not establish a user session.' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Authentication failed.' };
    }
  };

  const loginWithOAuth = async (provider: 'google' | 'github'): Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }> => {
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thecodexthrill.com';
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${origin}/auth/callback?next=/auth/continue`
        }
      });
      if (error) {
        showToast(`OAuth Error: ${error.message}`);
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      showToast(`OAuth Error: ${err?.message || 'Authentication failed'}`);
      return { success: false, error: err?.message };
    }
  };

  const registerClientAccount = async (name: string, email: string, password: string, company: string): Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }> => {
    const cleanEmail = email.trim().toLowerCase();

    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thecodexthrill.com';
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: password,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=/auth/continue`,
          data: {
            full_name: name,
            company_name: company
          }
        }
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.session) {
        await syncSupabaseSession();
        if (typeof window !== 'undefined') {
          window.location.assign('/auth/continue');
        }
      } else {
        showToast('Verification email sent. Confirm your email address, then sign in.');
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Registration failed.' };
    }
  };

  const updateUserPassword = async (newPassword: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    if (newPassword.length < 8) {
      return { success: false, error: 'Password must be at least 8 characters long.' };
    }
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        return { success: false, error: error.message };
      }
      addAuditLog('USER_PASSWORD_UPDATED', `User ${currentUser?.email || 'authenticated user'} updated password in Supabase.`);
      showToast('Password successfully updated.');
      return { success: true, message: 'Password updated successfully in Supabase.' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update password.' };
    }
  };

  const logout = async () => {
    if (currentUser) {
      addAuditLog('USER_LOGOUT', `User ${currentUser.email} ended session.`);
    }
    try {
      await supabase.auth.signOut();
    } catch {
      // continue clearing local UI state
    }
    setCurrentUser(null);
    setUsers([]);
    setInvitations([]);
    setCurrentTab('login');
    showToast('Signed out of Supabase session.');
  };

  const requestPasswordReset = async (email: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thecodexthrill.com';
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${origin}/auth/callback?next=/reset-password`,
      });
      if (error) {
        return { success: false, error: error.message };
      }
      addAuditLog('PASSWORD_RESET_REQUESTED', 'Password reset dispatched to ' + email);
      return {
        success: true,
        message: 'Password recovery request accepted. Check your email inbox for the reset link.',
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to send recovery email.' };
    }
  };

  const elevateCurrentUserMfa = async () => {
    const resolved = await syncSupabaseSession();
    if (resolved && resolved.mfaVerified) {
      addAuditLog('MFA_CHALLENGE_VERIFIED', `User ${resolved.email} satisfied TOTP AAL2 challenge.`);
      showToast('MFA Verified. Privileged AAL2 session active.');
      setMfaModalOpen(false);
      const isPlatform = Boolean(
        resolved.isSuperAdmin ||
        ['Platform Admin', 'Developer', 'Support Staff'].includes(resolved.role)
      );
      setCurrentTab(isPlatform ? 'admin' : 'portal');
    } else {
      showToast('AAL2 assurance could not be confirmed from Supabase yet. Please retry.');
    }
  };

  const verifyMfa = async (code: string, factorId?: string): Promise<{ success: boolean; error?: string }> => {
    const cleanCode = code.trim();
    if (!/^\d{6}$/.test(cleanCode)) {
      return { success: false, error: 'Please enter a valid 6-digit numeric authenticator code.' };
    }

    try {
      let targetFactorId = factorId;
      if (!targetFactorId) {
        const { data: factors, error: factorsErr } = await supabase.auth.mfa.listFactors();
        if (!factorsErr && factors) {
          const verified = factors.totp?.find(f => f.status === 'verified');
          if (verified) targetFactorId = verified.id;
        }
      }

      if (targetFactorId) {
        const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: targetFactorId });
        if (challengeError) throw challengeError;
        const { error: verifyError } = await supabase.auth.mfa.verify({
          factorId: targetFactorId,
          challengeId: challenge.id,
          code: cleanCode
        });
        if (verifyError) throw verifyError;
      } else {
        return { success: false, error: 'No verified authenticator factor found. Please scan the QR code to enroll your Google Authenticator app.' };
      }

      await elevateCurrentUserMfa();
      return { success: true };
    } catch (err: any) {
      return { 
        success: false, 
        error: err?.message || 'Invalid Google Authenticator code. Check your app and ensure device time is synchronized.' 
      };
    }
  };

  // Role permissions (strictly derived from database-backed session)
  const role = currentUser?.role ?? 'Visitor';
  const isSuperAdmin = Boolean(
    currentUser &&
    currentUser.role === 'Super Admin' &&
    currentUser.isSuperAdmin === true &&
    currentUser.mfaVerified === true
  );
  const isPlatformAdmin = Boolean(
    currentUser &&
    role === 'Platform Admin' &&
    currentUser.mfaVerified === true
  );
  const isDeveloper = Boolean(currentUser && role === 'Developer');
  const isSupportStaff = Boolean(currentUser && role === 'Support Staff');
  const isOrgOwner = Boolean(currentUser && role === 'Organization Owner' && currentUser.mfaVerified === true);
  const isOrgAdmin = Boolean(currentUser && role === 'Organization Admin' && currentUser.mfaVerified === true);
  const isProjectManager = Boolean(currentUser && role === 'Project Manager');
  const isClientMember = Boolean(currentUser && role === 'Client Member');
  const isCustomer = Boolean(currentUser && role === 'Customer');
  const isVisitor = role === 'Visitor' || !currentUser;

  const canAccessAdmin = isSuperAdmin || isPlatformAdmin || isDeveloper || isSupportStaff;
  const canAccessPortal = isOrgOwner || isOrgAdmin || isProjectManager || isClientMember || isCustomer;

  // Strict Super Admin Access Guard
  const ensureSuperAdmin = (actionName: string): boolean => {
    if (!isSuperAdmin) {
      showToast(`Permission Denied: Only the verified singleton Super Admin (with AAL2 MFA) has authority to ${actionName}.`);
      return false;
    }
    return true;
  };

  const refreshAdminUsers = React.useCallback(async () => {
    if (!isSuperAdmin && !isPlatformAdmin) {
      setUsers([]);
      setInvitations([]);
      return;
    }
    setUsersLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) return;
      const json = await res.json();

      if (Array.isArray(json.users)) {
        const mappedUsers: UserProfile[] = json.users.map((u: any) => {
          const primaryRole: UserRole = u.isSuperAdmin
            ? 'Super Admin'
            : u.platformRoles?.includes('platform_admin')
              ? 'Platform Admin'
              : u.platformRoles?.includes('developer')
                ? 'Developer'
                : u.platformRoles?.includes('support_staff')
                  ? 'Support Staff'
                  : u.organizations?.some((o: any) => o.roles?.includes('organization_owner'))
                    ? 'Organization Owner'
                    : u.organizations?.some((o: any) => o.roles?.includes('organization_admin'))
                      ? 'Organization Admin'
                      : u.organizations?.some((o: any) => o.roles?.includes('project_manager'))
                        ? 'Project Manager'
                        : u.organizations?.some((o: any) => o.roles?.includes('client_member'))
                          ? 'Client Member'
                          : 'No platform role';

          const orgSummary = Array.isArray(u.organizations) && u.organizations.length > 0
            ? u.organizations
                .map((o: any) => `${o.organizationName} (${o.membershipStatus}) ${o.roles?.join(', ') || ''}`.trim())
                .join(' · ')
            : undefined;

          const mfaStatus: UserProfile['mfaStatus'] =
            u.mfaStatus === 'verified_totp'
              ? 'Verified TOTP (1)'
              : u.mfaStatus === 'unverified_factor'
                ? 'Unverified Factor'
                : u.mfaStatus === 'unavailable'
                  ? 'Unavailable'
                  : 'No Factor Enrolled';

          const accessState: UserProfile['accessState'] =
            u.accessStatus === 'protected_owner'
              ? 'Protected Owner'
              : u.accessStatus === 'disabled'
                ? 'Revoked'
                : u.accessStatus === 'pending_verification'
                  ? 'Pending Verification'
                  : u.accessStatus === 'no_workspace_role'
                    ? 'No Workspace Role'
                    : 'Active Access';

          return {
            id: u.userId,
            email: u.email,
            username: u.email ? u.email.split('@')[0] : u.userId.slice(0, 8),
            fullName: u.displayName || (u.email ? u.email.split('@')[0] : 'User'),
            role: primaryRole,
            isSuperAdmin: Boolean(u.isSuperAdmin),
            platformRoles: u.platformRoles || [],
            orgName: u.organizations?.[0]?.organizationName,
            hasOrgRecords: Array.isArray(u.organizations) && u.organizations.length > 0,
            rolesAndOrganizations: u.isSuperAdmin
              ? 'Global Super Admin'
              : orgSummary || primaryRole,
            emailConfirmed: Boolean(u.emailConfirmedAt),
            mfaStatus,
            sessionStatus: u.currentSessionAal === 'aal2' ? 'Session: AAL2 Verified' : undefined,
            inviteStatus: u.invitedAt
              ? `Invited ${new Date(u.invitedAt).toLocaleDateString('en-US')}`
              : 'No formal platform invitation record',
            accessState,
            accountType:
              u.diagnosticCategory === 'confirmed_test_account'
                ? 'Test Artifact'
                : u.diagnosticCategory === 'unknown_unassigned_account'
                  ? 'Unassigned Account'
                  : 'Verified Account',
            mfaRequired: Boolean(u.isSuperAdmin || u.platformRoles?.includes('platform_admin')),
            mfaVerified: u.mfaStatus === 'verified_totp',
            mfaLevel: u.currentSessionAal === 'aal2' ? 'aal2' : 'aal1',
            canRevokeAccess: Boolean(u.canRevokeAccess),
            canRestoreAccess: Boolean(u.canRestoreAccess),
            canPermanentlyDelete: Boolean(u.canPermanentlyDelete),
            permanentDeleteBlockReason: u.permanentDeleteBlockReason ?? null,
            revoked: u.accessStatus === 'disabled',
            createdAt: u.createdAt ? String(u.createdAt).substring(0, 10) : '',
            createdFormatted: u.createdAt ? new Date(u.createdAt).toLocaleString('en-US') : '',
            lastLogin: u.lastSignInAt ? new Date(u.lastSignInAt).toLocaleString('en-US') : 'Never signed in',
          };
        });
        setUsers(mappedUsers);
      }

      if (Array.isArray(json.invitations)) {
        const invRoleLabel = (r: string): UserRole =>
          r === 'platform_admin'
            ? 'Platform Admin'
            : r === 'developer'
              ? 'Developer'
              : r === 'support_staff'
                ? 'Support Staff'
                : 'No platform role';
        setInvitations(
          json.invitations.map((inv: any) => ({
            id: inv.id,
            token: 'Supabase Cryptographic Token',
            email: inv.email,
            role: invRoleLabel(inv.role),
            invitedBy: 'Super Admin',
            createdAt: inv.created_at ? new Date(inv.created_at).toLocaleString('en-US') : '',
            expiresAt: inv.expires_at ? new Date(inv.expires_at).toLocaleString('en-US') : '',
            status: inv.status,
          })),
        );
      }
    } catch (err) {
      console.warn('[CompanyContext] Failed to load admin user directory:', err);
    } finally {
      setUsersLoading(false);
    }
  }, [isSuperAdmin, isPlatformAdmin]);

  useEffect(() => {
    if (isSuperAdmin || isPlatformAdmin) {
      void refreshAdminUsers();
    }
  }, [isSuperAdmin, isPlatformAdmin, refreshAdminUsers]);

  const applyWorkspaceData = React.useCallback((ws: any, forceCmsSync = false) => {
    if (!ws || typeof ws !== 'object') return;
    if (Array.isArray(ws.leads)) setLeadsState(ws.leads);
    if (Array.isArray(ws.clients)) setClientsState(ws.clients);
    if (Array.isArray(ws.projects)) setProjectsState(ws.projects);
    if (Array.isArray(ws.tasks)) setTasksState(ws.tasks);
    if (Array.isArray(ws.invoices)) setInvoicesState(ws.invoices);
    if (Array.isArray(ws.supportTickets)) setSupportTicketsState(ws.supportTickets);
    if (Array.isArray(ws.notifications)) setNotificationsState(ws.notifications);
    if (Array.isArray(ws.files)) setFilesState(ws.files);
    if (Array.isArray(ws.blogArticles)) setBlogArticlesState(ws.blogArticles);
    if (Array.isArray(ws.auditLogs)) setAuditLogs(ws.auditLogs);
    if (Array.isArray(ws.caseStudies) && (ws.caseStudies.length > 0 || forceCmsSync)) {
      setCaseStudiesState(ws.caseStudies);
      companyStorageService.saveCaseStudies(ws.caseStudies);
    }
    if (Array.isArray(ws.services) && (ws.services.length > 0 || forceCmsSync)) {
      setServicesState(ws.services);
      companyStorageService.saveServices(ws.services);
    }
    if (Array.isArray(ws.heroSlides) && (ws.heroSlides.length > 0 || forceCmsSync)) {
      setHeroSlides(ws.heroSlides);
      companyStorageService.saveHeroSlides(ws.heroSlides);
    }
    if (Array.isArray(ws.techStack) && (ws.techStack.length > 0 || forceCmsSync)) {
      setTechStackState(ws.techStack);
      companyStorageService.saveTechStack(ws.techStack);
    }
    if (Array.isArray(ws.processSteps) && (ws.processSteps.length > 0 || forceCmsSync)) {
      setProcessStepsState(ws.processSteps);
    }
    if (Array.isArray(ws.faqs) && (ws.faqs.length > 0 || forceCmsSync)) {
      setFaqsState(ws.faqs);
    }
    if (Array.isArray(ws.industries) && (ws.industries.length > 0 || forceCmsSync)) {
      setIndustriesState(ws.industries);
    }
    if (Array.isArray(ws.verifications) && (ws.verifications.length > 0 || forceCmsSync)) {
      setVerificationsState(ws.verifications);
      companyStorageService.saveVerifications(ws.verifications);
    }
    if (ws.telemetry) {
      setWorkspaceTelemetry(ws.telemetry);
      if (ws.telemetry.superAdminEmail) {
        setSettingsState(prev =>
          prev.superAdminEmail === ws.telemetry.superAdminEmail
            ? prev
            : { ...prev, superAdminEmail: ws.telemetry.superAdminEmail },
        );
      }
    }
  }, []);

  const refreshAdminWorkspace = React.useCallback(async () => {
    if (!isSuperAdmin && !isPlatformAdmin && !isDeveloper && !isSupportStaff) {
      return;
    }
    setWorkspaceLoading(true);
    try {
      const res = await fetch('/api/admin/workspace', {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) return;
      const ws = await res.json();
      applyWorkspaceData(ws);
    } catch (err) {
      console.warn('[CompanyContext] Failed to hydrate admin workspace:', err);
    } finally {
      setWorkspaceLoading(false);
    }
  }, [isSuperAdmin, isPlatformAdmin, isDeveloper, isSupportStaff, applyWorkspaceData]);

  useEffect(() => {
    if (
      (isSuperAdmin || isPlatformAdmin || isDeveloper || isSupportStaff) &&
      currentUser?.mfaVerified
    ) {
      void refreshAdminWorkspace();
    }
  }, [
    isSuperAdmin,
    isPlatformAdmin,
    isDeveloper,
    isSupportStaff,
    currentUser?.id,
    currentUser?.mfaVerified,
    refreshAdminWorkspace,
  ]);

  const mutateWorkspace = React.useCallback(
    async (
      action: string,
      payload: Record<string, unknown>,
      successToast?: string,
      forceCmsSync = false,
    ): Promise<boolean> => {
      try {
        const res = await fetch('/api/admin/workspace', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ action, payload }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(json.error || `Failed to save ${action} to Supabase.`);
          return false;
        }
        if (json.workspace) {
          applyWorkspaceData(json.workspace, forceCmsSync);
        }
        if (successToast) showToast(successToast);
        return true;
      } catch (err: unknown) {
        showToast(err instanceof Error ? err.message : 'Network error updating Supabase.');
        return false;
      }
    },
    [applyWorkspaceData],
  );

  // Invitations (backed by Supabase RPC + Auth Admin API)
  const createInvitation = async (email: string, inviteRole: UserRole): Promise<boolean> => {
    if (!ensureSuperAdmin('generate system invitations')) return false;
    try {
      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role: inviteRole }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Failed to issue Supabase invitation.');
        return false;
      }
      addAuditLog('INVITATION_CREATED', `Invited ${email} with assigned role ${inviteRole}.`);
      showToast(json.message || `Invitation dispatched to ${email}`);
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Network error while issuing invitation.');
      return false;
    }
  };

  const revokeInvitation = async (id: string): Promise<boolean> => {
    if (!ensureSuperAdmin('revoke invitations')) return false;
    try {
      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'revoke', id }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Failed to revoke invitation.');
        return false;
      }
      addAuditLog('INVITATION_REVOKED', `Invitation ID ${id} revoked.`);
      showToast('Invitation revoked in Supabase.');
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to revoke invitation.');
      return false;
    }
  };

  const resendInvitation = async (id: string): Promise<boolean> => {
    if (!ensureSuperAdmin('resend invitations')) return false;
    try {
      const res = await fetch('/api/admin/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'resend', id }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Failed to resend invitation.');
        return false;
      }
      showToast(json.message || 'Fresh invitation email dispatched.');
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to resend invitation.');
      return false;
    }
  };

  // CMS Updates (bi-directionally sync company settings and regional office hubs)
  const updateSettings = (s: CompanySettings) => {
    if (!ensureSuperAdmin('update company settings')) return;
    setSettingsState(s);
    companyStorageService.saveSettings(s);
    persistCloudModule('company-settings', 'Company Settings', s);

    const syncedOffices = {
      ...(aboutContent.offices || {}),
      agraAddress: s.agraAddress || s.address,
      agraPhone: s.phone,
      agraEmail: s.email,
      agraHours: s.workingHours || aboutContent.offices?.agraHours,
      mathuraAddress: s.mathuraAddress || aboutContent.offices?.mathuraAddress,
      mathuraPhone: s.mathuraPhone || s.phone,
      mathuraEmail: s.mathuraEmail || aboutContent.offices?.mathuraEmail,
      mathuraHours: s.mathuraWorkingHours || aboutContent.offices?.mathuraHours,
    };
    const syncedAbout: AboutContentConfig = {
      ...aboutContent,
      offices: syncedOffices,
    };
    setAboutContentState(syncedAbout);
    companyStorageService.saveAboutContent(syncedAbout);
    persistCloudModule('about-content', 'About Page Content & Offices', syncedAbout);
  };

  const updateAnnouncement = (a: AnnouncementBarConfig) => {
    if (!ensureSuperAdmin('update announcement bar')) return;
    setAnnouncementState(a);
    companyStorageService.saveAnnouncement(a);
    persistCloudModule('announcement', 'Announcement Bar', a, 'Announcement bar updated & synced to cloud.');
    addAuditLog('ANNOUNCEMENT_UPDATED', `Announcement updated: ${a.text.substring(0, 40)}...`);
  };

  const updateHero = (h: HeroConfig) => {
    if (!ensureSuperAdmin('update hero configuration')) return;
    setHeroState(h);
    companyStorageService.saveHero(h);
    persistCloudModule('hero', 'Hero Configuration', h);
    addAuditLog('HERO_UPDATED', 'Hero section configuration and stats updated.');
  };

  const updateHeroStat = (id: string, stat: { label?: string; value?: string; suffix?: string }) => {
    if (!ensureSuperAdmin('update hero metrics')) return;
    const updatedStats = hero.stats.map(s => s.id === id ? { ...s, ...stat } : s);
    const updatedHero = { ...hero, stats: updatedStats };
    setHeroState(updatedHero);
    companyStorageService.saveHero(updatedHero);
    persistCloudModule('hero', 'Hero Configuration', updatedHero);
    addAuditLog('HERO_STAT_UPDATED', `Updated hero metric ID ${id}`);
  };

  const updateHeroSlide = (id: string, s: Partial<HeroSlide>) => {
    if (!ensureSuperAdmin('update hero slide')) return;
    void mutateWorkspace('slide.update', { id, ...s }, 'Hero media slide updated in Supabase.', true);
  };

  const addHeroSlide = (s: Omit<HeroSlide, 'id'>) => {
    if (!ensureSuperAdmin('add hero slide')) return;
    void mutateWorkspace('slide.create', { ...s }, 'Hero media slide published to Supabase.', true);
  };

  const deleteHeroSlide = (id: string) => {
    if (!ensureSuperAdmin('delete hero slide')) return;
    void mutateWorkspace('slide.delete', { id }, 'Hero media slide deleted from Supabase.', true);
  };

  const revokeUserAccess = async (id: string, restore = false): Promise<boolean> => {
    if (!ensureSuperAdmin(restore ? 'restore user access' : 'revoke user access')) return false;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: restore ? 'restore' : 'revoke',
          targetUserId: id,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Failed to update user access in Supabase.');
        return false;
      }
      addAuditLog(restore ? 'USER_ACCESS_RESTORED' : 'USER_ACCESS_REVOKED', `User ID ${id}`);
      showToast(json.message || 'User access updated in Supabase.');
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to update user access.');
      return false;
    }
  };

  const updateMegaMenu = (m: MegaMenuCategory[]) => {
    if (!ensureSuperAdmin('update mega menu structure')) return;
    setMegaMenuState(m);
    companyStorageService.saveMegaMenu(m);
    persistCloudModule('megamenu', 'Main Navigation & Mega Menu', m, 'Mega Menu updated dynamically & synced to cloud.');
    addAuditLog('MEGAMENU_UPDATED', 'Navigation Mega Menu structure republished.');
  };

  const addMegaMenuItem = (categoryId: MegaMenuCategory['id'], item: Omit<MegaMenuItem, 'id' | 'category'>) => {
    if (!ensureSuperAdmin('add mega menu item')) return;
    const newItem: MegaMenuItem = {
      ...item,
      id: `menu-${Date.now()}`,
      category: categoryId
    };
    const updated = megaMenu.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, items: [...cat.items, newItem] };
      }
      return cat;
    });
    setMegaMenuState(updated);
    companyStorageService.saveMegaMenu(updated);
    persistCloudModule('megamenu', 'Main Navigation & Mega Menu', updated, `Added ${newItem.title} to navigation menu & synced to cloud.`);
    addAuditLog('MEGAMENU_ITEM_ADDED', `Added menu item ${newItem.title} under ${categoryId}`);
  };

  const updateMegaMenuItem = (categoryId: MegaMenuCategory['id'], itemId: string, item: Partial<MegaMenuItem>) => {
    if (!ensureSuperAdmin('update mega menu item')) return;
    const updated = megaMenu.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          items: cat.items.map(i => i.id === itemId ? { ...i, ...item } : i)
        };
      }
      return cat;
    });
    setMegaMenuState(updated);
    companyStorageService.saveMegaMenu(updated);
    persistCloudModule('megamenu', 'Main Navigation & Mega Menu', updated, 'Menu item updated & synced to cloud.');
    addAuditLog('MEGAMENU_ITEM_UPDATED', `Updated menu item ID ${itemId}`);
  };

  const deleteMegaMenuItem = (categoryId: MegaMenuCategory['id'], itemId: string) => {
    if (!ensureSuperAdmin('delete mega menu item')) return;
    const updated = megaMenu.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          items: cat.items.filter(i => i.id !== itemId)
        };
      }
      return cat;
    });
    setMegaMenuState(updated);
    companyStorageService.saveMegaMenu(updated);
    persistCloudModule('megamenu', 'Main Navigation & Mega Menu', updated, 'Menu item removed & synced to cloud.');
    addAuditLog('MEGAMENU_ITEM_DELETED', `Deleted menu item ID ${itemId}`);
  };

  const updateServices = (s: CompanyServiceItem[]) => {
    if (!ensureSuperAdmin('update services')) return;
    setServicesState(s);
    companyStorageService.saveServices(s);
    persistCloudModule('services', 'Engineering Services', s, 'Services updated & synced to cloud.');
  };

  const addService = (s: Omit<CompanyServiceItem, 'id'>) => {
    if (!ensureSuperAdmin('add service')) return;
    void mutateWorkspace('service.create', { ...s }, 'Service published to Supabase.', true);
  };

  const updateService = (id: string, s: Partial<CompanyServiceItem>) => {
    if (!ensureSuperAdmin('update service')) return;
    void mutateWorkspace('service.update', { id, ...s }, 'Service updated in Supabase.', true);
  };

  const deleteService = (id: string) => {
    if (!ensureSuperAdmin('delete service')) return;
    void mutateWorkspace('service.delete', { id }, 'Service deleted from Supabase.', true);
  };

  const updateCaseStudies = (c: CaseStudyItem[]) => {
    if (!ensureSuperAdmin('update case studies')) return;
    setCaseStudiesState(c);
    companyStorageService.saveCaseStudies(c);
    persistCloudModule('case-studies', 'Verified Case Studies & Projects', c, 'Case studies updated & synced to cloud.');
  };

  const addCaseStudy = (c: Omit<CaseStudyItem, 'id'>) => {
    if (!ensureSuperAdmin('add case study')) return;
    void mutateWorkspace('portfolio.create', { ...c }, 'Case study saved to Supabase.', true);
  };

  const updateCaseStudy = (id: string, c: Partial<CaseStudyItem>) => {
    if (!ensureSuperAdmin('update case study')) return;
    void mutateWorkspace('portfolio.update', { id, ...c }, 'Case study updated in Supabase.', true);
  };

  const deleteCaseStudy = (id: string) => {
    if (!ensureSuperAdmin('delete case study')) return;
    void mutateWorkspace('portfolio.delete', { id }, 'Case study deleted from Supabase.', true);
  };

  // Verification Engine
  const updateVerifications = (v: VerificationRecord[]) => {
    if (!ensureSuperAdmin('update verifications')) return;
    setVerificationsState(v);
    companyStorageService.saveVerifications(v);
    persistCloudModule('verifications', 'Authenticity & IP Verifications', v, 'Verification records updated & synced to cloud.');
  };

  const addVerification = (v: Omit<VerificationRecord, 'id' | 'cryptographicHash'>): VerificationRecord => {
    if (!ensureSuperAdmin('issue verification record')) {
      return {
        ...v,
        id: 'denied',
        cryptographicHash: 'denied'
      };
    }
    const pseudoHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newV: VerificationRecord = {
      ...v,
      id: `vr-${Date.now()}`,
      cryptographicHash: pseudoHash
    };
    const updated = [newV, ...verifications];
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    void mutateWorkspace('verification.create', { ...newV }, `Verification record ${v.verificationCode} saved to Supabase.`, true);
    return newV;
  };

  const updateVerification = (id: string, v: Partial<VerificationRecord>) => {
    if (!ensureSuperAdmin('update verification record')) return;
    const updated = verifications.map(item => item.id === id ? { ...item, ...v } : item);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    void mutateWorkspace('verification.update', { id, ...v }, 'Verification record updated in Supabase.', true);
  };

  const deleteVerification = (id: string) => {
    if (!ensureSuperAdmin('delete verification record')) return;
    const updated = verifications.filter(v => v.id !== id);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    void mutateWorkspace('verification.delete', { id }, 'Verification record deleted from Supabase.', true);
  };

  const verifyCode = (code: string): VerificationRecord | null => {
    const clean = code.trim().toUpperCase();
    return verifications.find(v => v.verificationCode.toUpperCase() === clean) || null;
  };

  // Testimonials
  const updateTestimonials = (t: TestimonialItem[]) => {
    if (!ensureSuperAdmin('update testimonials')) return;
    setTestimonialsState(t);
    companyStorageService.saveTestimonials(t);
    persistCloudModule('testimonials', 'Client Endorsements & Reviews', t, 'Client reviews updated & synced to cloud.');
  };

  const addTestimonial = (t: Omit<TestimonialItem, 'id'>) => {
    if (!ensureSuperAdmin('add testimonial')) return;
    const newT: TestimonialItem = { ...t, id: `test-${Date.now()}` };
    const updated = [newT, ...testimonials];
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    persistCloudModule('testimonials', 'Client Endorsements & Reviews', updated, 'Client review published & synced to cloud.');
  };

  const updateTestimonial = (id: string, t: Partial<TestimonialItem>) => {
    if (!ensureSuperAdmin('update testimonial')) return;
    const updated = testimonials.map(item => item.id === id ? { ...item, ...t } : item);
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    persistCloudModule('testimonials', 'Client Endorsements & Reviews', updated, 'Testimonial updated & synced to cloud.');
    addAuditLog('TESTIMONIAL_UPDATED', `Testimonial updated ID: ${id}`);
  };

  const deleteTestimonial = (id: string) => {
    if (!ensureSuperAdmin('delete testimonial')) return;
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    persistCloudModule('testimonials', 'Client Endorsements & Reviews', updated, 'Client review removed & synced to cloud.');
  };

  // Tech stack
  const updateTechStack = (ts: TechStackItem[]) => {
    if (!ensureSuperAdmin('update tech stack')) return;
    setTechStackState(ts);
    companyStorageService.saveTechStack(ts);
    persistCloudModule('tech-stack', 'Enterprise Technology Stack Matrix', ts, 'Tech stack updated & synced to cloud.');
  };

  const addTechItem = (ts: Omit<TechStackItem, 'id'>) => {
    if (!ensureSuperAdmin('add tech stack item')) return;
    void mutateWorkspace('tech.create', { ...ts }, 'Technology added to Supabase.', true);
  };

  const updateTechItem = (id: string, ts: Partial<TechStackItem>) => {
    if (!ensureSuperAdmin('update tech stack item')) return;
    void mutateWorkspace('tech.update', { id, ...ts }, 'Technology updated in Supabase.', true);
  };

  const deleteTechItem = (id: string) => {
    if (!ensureSuperAdmin('delete tech stack item')) return;
    void mutateWorkspace('tech.delete', { id }, 'Technology removed from Supabase.', true);
  };

  // Delivery Process Steps (cms_process_steps)
  const addProcessStep = (ps: Omit<ProcessStepItem, 'id'>) => {
    if (!ensureSuperAdmin('add delivery process step')) return;
    void mutateWorkspace('process_step.create', { ...ps }, 'Delivery stage saved to Supabase.', true);
  };

  const updateProcessStep = (id: string, ps: Partial<ProcessStepItem>) => {
    if (!ensureSuperAdmin('update delivery process step')) return;
    void mutateWorkspace('process_step.update', { id, ...ps }, 'Delivery stage updated in Supabase.', true);
  };

  const deleteProcessStep = (id: string) => {
    if (!ensureSuperAdmin('delete delivery process step')) return;
    void mutateWorkspace('process_step.delete', { id }, 'Delivery stage deleted from Supabase.', true);
  };

  // Engineering FAQs (cms_faqs)
  const addFaq = (f: Omit<FaqItem, 'id'>) => {
    if (!ensureSuperAdmin('add FAQ item')) return;
    void mutateWorkspace('faq.create', { ...f }, 'FAQ added to Supabase.', true);
  };

  const updateFaq = (id: string, f: Partial<FaqItem>) => {
    if (!ensureSuperAdmin('update FAQ item')) return;
    void mutateWorkspace('faq.update', { id, ...f }, 'FAQ updated in Supabase.', true);
  };

  const deleteFaq = (id: string) => {
    if (!ensureSuperAdmin('delete FAQ item')) return;
    void mutateWorkspace('faq.delete', { id }, 'FAQ deleted from Supabase.', true);
  };

  // Sector / Industry Capabilities (cms_industries)
  const addIndustry = (ind: Omit<IndustryItem, 'id'>) => {
    if (!ensureSuperAdmin('add industry capability')) return;
    void mutateWorkspace('industry.create', { ...ind }, 'Industry capability saved to Supabase.', true);
  };

  const updateIndustry = (id: string, ind: Partial<IndustryItem>) => {
    if (!ensureSuperAdmin('update industry capability')) return;
    void mutateWorkspace('industry.update', { id, ...ind }, 'Industry capability updated in Supabase.', true);
  };

  const deleteIndustry = (id: string) => {
    if (!ensureSuperAdmin('delete industry capability')) return;
    void mutateWorkspace('industry.delete', { id }, 'Industry capability deleted from Supabase.', true);
  };

  // Leads CRM (submitLead is public intake, update/delete strictly Super Admin)
  const submitLead = (lead: Omit<LeadItem, 'id' | 'status' | 'submittedAt'>) => {
    void fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(json.error || 'Failed to record inquiry in database.');
          return;
        }
        if (json.lead) {
          setLeadsState(prev => [json.lead, ...prev]);
        }
        if (isSuperAdmin && currentUser?.mfaVerified) {
          void refreshAdminWorkspace();
        }
        showToast('Inquiry received! Recorded in database and routed to notification desk.');
      })
      .catch((err) => {
        console.warn('[TheCodexThrill Lead Persist Error]', err);
        showToast('Network error while recording inquiry.');
      });
  };

  const resendLeadEmailNotification = async (leadId: string): Promise<boolean> => {
    const target = leads.find(l => l.id === leadId);
    if (!target) {
      showToast('Lead record not found.');
      return false;
    }
    const res = await leadEmailService.sendLeadEmailNotification(target);
    showToast('Lead notification dispatched to verified administrators.');
    return res.success;
  };

  const updateLead = (id: string, lead: Partial<LeadItem>) => {
    if (!ensureSuperAdmin('update lead information')) return;
    void mutateWorkspace('lead.update', { id, ...lead }, 'Lead updated in Supabase.');
  };

  const updateLeadStatus = (id: string, status: LeadItem['status']) => {
    if (!ensureSuperAdmin('update lead status')) return;
    void mutateWorkspace('lead.update', { id, status }, `Lead status updated to ${status}.`);
  };

  const deleteLead = (id: string) => {
    if (!ensureSuperAdmin('delete lead')) return;
    void mutateWorkspace('lead.delete', { id }, 'Lead deleted from Supabase.');
  };

  // Clients
  const addClient = (c: Omit<ClientAccount, 'id' | 'joinedDate'>) => {
    if (!ensureSuperAdmin('create client account')) return;
    void mutateWorkspace('client.create', { ...c }, `Client organization ${c.name} created in Supabase.`);
  };

  const updateClient = (id: string, c: Partial<ClientAccount>) => {
    if (!ensureSuperAdmin('update client account')) return;
    void mutateWorkspace('client.update', { id, ...c }, 'Client organization updated in Supabase.');
  };

  const deleteClient = (id: string) => {
    if (!ensureSuperAdmin('delete client account')) return;
    void mutateWorkspace('client.delete', { id }, 'Client organization archived in Supabase.');
  };

  // Projects
  const addProject = (p: Omit<ProjectItem, 'id'>) => {
    if (!ensureSuperAdmin('initialize project')) return;
    void mutateWorkspace('project.create', { ...p }, `Project ${p.name} created in Supabase.`);
  };

  const updateProject = (id: string, p: Partial<ProjectItem>) => {
    if (!ensureSuperAdmin('update project')) return;
    void mutateWorkspace('project.update', { id, ...p }, 'Project updated in Supabase.');
  };

  const deleteProject = (id: string) => {
    if (!ensureSuperAdmin('delete project')) return;
    void mutateWorkspace('project.delete', { id }, 'Project deleted from Supabase.');
  };

  const updateProjectProgress = (id: string, progress: number, status?: ProjectItem['status']) => {
    if (!ensureSuperAdmin('update project progress')) return;
    const nextStatus = status || (progress >= 100 ? 'COMPLETED' : 'IN_PROGRESS');
    void mutateWorkspace('project.update', { id, progress, status: nextStatus }, 'Project progress updated in Supabase.');
  };

  // Tasks
  const addTask = (t: Omit<TaskItem, 'id'>) => {
    if (!ensureSuperAdmin('assign task')) return;
    void mutateWorkspace('task.create', { ...t }, `Task created for ${t.assignee} in Supabase.`);
  };

  const updateTask = (id: string, t: Partial<TaskItem>) => {
    if (!ensureSuperAdmin('update task')) return;
    void mutateWorkspace('task.update', { id, ...t }, 'Task updated in Supabase.');
  };

  const deleteTask = (id: string) => {
    if (!ensureSuperAdmin('delete task')) return;
    void mutateWorkspace('task.delete', { id }, 'Task deleted from Supabase.');
  };

  const toggleTaskStatus = (id: string) => {
    if (!ensureSuperAdmin('toggle task status')) return;
    const current = tasks.find(t => t.id === id);
    const nextStatus: TaskItem['status'] = current?.status === 'DONE' ? 'IN_PROGRESS' : 'DONE';
    void mutateWorkspace('task.update', { id, status: nextStatus });
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    void mutateWorkspace('notification.markRead', { id });
  };

  const markAllNotificationsRead = () => {
    void mutateWorkspace('notification.markAllRead', {}, 'All notifications marked as read.');
  };

  const deleteNotification = (id: string) => {
    if (!ensureSuperAdmin('delete notification')) return;
    void mutateWorkspace('notification.delete', { id }, 'Notification deleted.');
  };

  const clearAllNotifications = () => {
    if (!ensureSuperAdmin('clear all notifications')) return;
    void mutateWorkspace('notification.clearAll', {}, 'All notifications cleared.');
  };

  // Invoices
  const addInvoice = (i: Omit<BillingInvoice, 'id'>) => {
    if (!ensureSuperAdmin('create billing invoice')) return;
    void mutateWorkspace('invoice.create', { ...i }, `Invoice ${i.invoiceNumber} saved to Supabase.`);
  };

  const updateInvoice = (id: string, i: Partial<BillingInvoice>) => {
    if (!ensureSuperAdmin('update billing invoice')) return;
    void mutateWorkspace('invoice.update', { id, ...i }, 'Invoice updated in Supabase.');
  };

  const deleteInvoice = (id: string) => {
    if (!ensureSuperAdmin('delete billing invoice')) return;
    void mutateWorkspace('invoice.delete', { id }, 'Invoice deleted from Supabase.');
  };

  // Support Tickets
  const addSupportTicket = (st: Omit<SupportTicket, 'id' | 'createdAt'>) => {
    if (!ensureSuperAdmin('open support ticket')) return;
    void mutateWorkspace('support.create', { ...st }, `Support ticket ${st.ticketCode} created in Supabase.`);
  };

  const updateSupportTicket = (id: string, st: Partial<SupportTicket>) => {
    if (!ensureSuperAdmin('update support ticket')) return;
    void mutateWorkspace('support.update', { id, ...st }, 'Support ticket updated in Supabase.');
  };

  const deleteSupportTicket = (id: string) => {
    if (!ensureSuperAdmin('delete support ticket')) return;
    void mutateWorkspace('support.delete', { id }, 'Support ticket deleted from Supabase.');
  };

  // Blog Articles
  const addBlogArticle = (b: Omit<BlogArticle, 'id'>) => {
    if (!ensureSuperAdmin('publish blog article')) return;
    void mutateWorkspace('blog.create', { ...b }, `Article '${b.title}' published to Supabase.`);
  };

  const updateBlogArticle = (id: string, b: Partial<BlogArticle>) => {
    if (!ensureSuperAdmin('update blog article')) return;
    void mutateWorkspace('blog.update', { id, ...b }, 'Blog article updated in Supabase.');
  };

  const deleteBlogArticle = (id: string) => {
    if (!ensureSuperAdmin('delete blog article')) return;
    void mutateWorkspace('blog.delete', { id }, 'Blog article deleted from Supabase.');
  };

  // Files
  const addFile = (f: Omit<FileAsset, 'id' | 'uploadedAt'>) => {
    if (!ensureSuperAdmin('upload file asset')) return;
    void mutateWorkspace('file.create', { ...f }, `Manifest ${f.name} recorded in Supabase.`);
  };

  const deleteFile = (id: string) => {
    if (!ensureSuperAdmin('delete file asset')) return;
    void mutateWorkspace('file.delete', { id }, 'File deleted from Supabase.');
  };

  // Team & Users (strictly persisted in Supabase Auth & PostgreSQL RPCs)
  const deleteUser = async (
    id: string,
    confirmationEmail?: string,
    typedConfirmation?: string,
  ): Promise<boolean> => {
    if (!ensureSuperAdmin('delete user')) return false;
    const target = users.find(u => u.id === id);
    if (target?.isSuperAdmin || target?.role === 'Super Admin') {
      showToast('Cannot delete the singleton Super Admin account invariant!');
      return false;
    }
    const emailToConfirm = confirmationEmail || target?.email || '';
    const phraseToConfirm = typedConfirmation || `DELETE ${emailToConfirm}`;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'delete',
          targetUserId: id,
          confirmationEmail: emailToConfirm,
          typedConfirmation: phraseToConfirm,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Could not delete user in Supabase.');
        return false;
      }
      addAuditLog('USER_DELETED', `Deleted user account ID: ${id}`);
      showToast(json.message || 'User account deleted from Supabase.');
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to delete user.');
      return false;
    }
  };

  const updateUserRole = async (userId: string, newRole: UserRole): Promise<boolean> => {
    if (!ensureSuperAdmin('reassign user role')) return false;
    try {
      const res = await fetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, role: newRole }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Role update rejected by Supabase.');
        return false;
      }
      addAuditLog('USER_ROLE_REASSIGNED', `Assigned role ${newRole} to user ID ${userId}.`);
      showToast(json.message || `User role updated to ${newRole} in Supabase.`);
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to update user role.');
      return false;
    }
  };

  const updateUserProfile = async (userId: string, fullName: string): Promise<boolean> => {
    if (!ensureSuperAdmin('edit team member profile')) return false;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_profile',
          targetUserId: userId,
          fullName: fullName.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(json.error || 'Could not update user profile in Supabase.');
        return false;
      }
      addAuditLog('USER_PROFILE_UPDATED', `Updated profile name for user ID ${userId}.`);
      showToast(json.message || 'User profile updated in Supabase.');
      await refreshAdminUsers();
      return true;
    } catch (err: any) {
      showToast(err?.message || 'Failed to update user profile.');
      return false;
    }
  };

  // About Content CMS
  const updateAboutContent = (a: AboutContentConfig) => {
    if (!ensureSuperAdmin('update about page content')) return;
    setAboutContentState(a);
    companyStorageService.saveAboutContent(a);
    persistCloudModule('about-content', 'About Page Content & Offices', a);
    if (a.offices) {
      const updatedSettings = {
        ...settings,
        ...(a.offices.agraAddress ? { agraAddress: a.offices.agraAddress, address: a.offices.agraAddress } : {}),
        ...(a.offices.agraPhone ? { phone: a.offices.agraPhone } : {}),
        ...(a.offices.agraEmail ? { email: a.offices.agraEmail } : {}),
        ...(a.offices.agraHours ? { workingHours: a.offices.agraHours } : {}),
        ...(a.offices.mathuraAddress ? { mathuraAddress: a.offices.mathuraAddress } : {}),
        ...(a.offices.mathuraPhone ? { mathuraPhone: a.offices.mathuraPhone } : {}),
        ...(a.offices.mathuraEmail ? { mathuraEmail: a.offices.mathuraEmail } : {}),
        ...(a.offices.mathuraHours ? { mathuraWorkingHours: a.offices.mathuraHours } : {}),
      };
      setSettingsState(updatedSettings);
      companyStorageService.saveSettings(updatedSettings);
      persistCloudModule('company-settings', 'Company Settings', updatedSettings);
    }
    addAuditLog('ABOUT_CONTENT_UPDATED', 'Updated About page copy, office hubs, and contact details');
  };

  const updateLeadershipMember = (id: string, m: Partial<LeadershipMember>) => {
    if (!ensureSuperAdmin('update leadership member')) return;
    const updatedLeaders = aboutContent.leaders.map(l => l.id === id ? { ...l, ...m } : l);
    const updated = { ...aboutContent, leaders: updatedLeaders };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, 'Leadership member updated & synced to cloud.');
    addAuditLog('LEADERSHIP_MEMBER_UPDATED', `Updated leadership member ID: ${id}`);
  };

  const addLeadershipMember = (m: Omit<LeadershipMember, 'id'>) => {
    if (!ensureSuperAdmin('add leadership member')) return;
    const newL: LeadershipMember = { ...m, id: `lead-${Date.now()}` };
    const updated = { ...aboutContent, leaders: [...aboutContent.leaders, newL] };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, `Added ${m.name} to leadership team & synced to cloud.`);
    addAuditLog('LEADERSHIP_MEMBER_ADDED', `Added leadership member ${m.name}`);
  };

  const deleteLeadershipMember = (id: string) => {
    if (!ensureSuperAdmin('delete leadership member')) return;
    const updated = { ...aboutContent, leaders: aboutContent.leaders.filter(l => l.id !== id) };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, 'Leadership member removed & synced to cloud.');
    addAuditLog('LEADERSHIP_MEMBER_DELETED', `Removed leadership member ID: ${id}`);
  };

  const updatePillar = (id: string, p: Partial<EngineeringPillar>) => {
    if (!ensureSuperAdmin('update engineering pillar')) return;
    const updatedPillars = aboutContent.pillars.map(pil => pil.id === id ? { ...pil, ...p } : pil);
    const updated = { ...aboutContent, pillars: updatedPillars };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, 'Engineering pillar updated & synced to cloud.');
  };

  const addPillar = (p: Omit<EngineeringPillar, 'id'>) => {
    if (!ensureSuperAdmin('add engineering pillar')) return;
    const newP: EngineeringPillar = { ...p, id: `pil-${Date.now()}` };
    const updated = { ...aboutContent, pillars: [...aboutContent.pillars, newP] };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, 'Engineering pillar added & synced to cloud.');
  };

  const deletePillar = (id: string) => {
    if (!ensureSuperAdmin('delete engineering pillar')) return;
    const updated = { ...aboutContent, pillars: aboutContent.pillars.filter(p => p.id !== id) };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    persistCloudModule('about-content', 'About Page Content & Offices', updated, 'Engineering pillar removed & synced to cloud.');
  };

  const resetToDefaults = () => {
    companyStorageService.clearAll();
    window.location.reload();
  };

  return (
    <CompanyContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        activeAdminTab,
        setActiveAdminTab,
        theme,
        toggleTheme,

        currentUser,
        setCurrentUser,
        loginWithPassword,
        loginWithOAuth,
        registerClientAccount,
        logout,
        verifyMfa,
        elevateCurrentUserMfa,
        updateUserPassword,
        requestPasswordReset,
        mfaModalOpen,
        setMfaModalOpen,
        authLoading,

        isSuperAdmin,
        isPlatformAdmin,
        isDeveloper,
        isSupportStaff,
        isOrgOwner,
        isOrgAdmin,
        isProjectManager,
        isClientMember,
        isCustomer,
        isVisitor,
        canAccessAdmin,
        canAccessPortal,

        invitations,
        createInvitation,
        revokeInvitation,
        resendInvitation,

        auditLogs,
        addAuditLog,

        settings,
        updateSettings,

        announcement,
        updateAnnouncement,

        hero,
        updateHero,
        updateHeroStat,
        heroSlides,
        updateHeroSlide,
        addHeroSlide,
        deleteHeroSlide,

        megaMenu,
        updateMegaMenu,
        addMegaMenuItem,
        updateMegaMenuItem,
        deleteMegaMenuItem,

        services,
        updateServices,
        addService,
        updateService,
        deleteService,

        caseStudies,
        updateCaseStudies,
        addCaseStudy,
        updateCaseStudy,
        deleteCaseStudy,

        verifications,
        updateVerifications,
        addVerification,
        updateVerification,
        deleteVerification,
        verifyCode,

        testimonials,
        updateTestimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,

        techStack,
        updateTechStack,
        addTechItem,
        updateTechItem,
        deleteTechItem,

        processSteps,
        addProcessStep,
        updateProcessStep,
        deleteProcessStep,

        faqs,
        addFaq,
        updateFaq,
        deleteFaq,

        industries,
        addIndustry,
        updateIndustry,
        deleteIndustry,
        cmsHydrated,

        leads,
        submitLead,
        updateLead,
        updateLeadStatus,
        deleteLead,
        resendLeadEmailNotification,

        clients,
        addClient,
        updateClient,
        deleteClient,

        projects,
        addProject,
        updateProject,
        deleteProject,
        updateProjectProgress,

        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,

        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        clearAllNotifications,

        invoices,
        addInvoice,
        updateInvoice,
        deleteInvoice,

        supportTickets,
        addSupportTicket,
        updateSupportTicket,
        deleteSupportTicket,

        blogArticles,
        addBlogArticle,
        updateBlogArticle,
        deleteBlogArticle,

        files,
        addFile,
        deleteFile,

        users,
        usersLoading,
        refreshAdminUsers,
        deleteUser,
        updateUserRole,
        updateUserProfile,
        revokeUserAccess,

        aboutContent,
        updateAboutContent,
        updateLeadershipMember,
        addLeadershipMember,
        deleteLeadershipMember,
        updatePillar,
        addPillar,
        deletePillar,

        workspaceTelemetry,
        workspaceLoading,
        refreshAdminWorkspace,

        toastMessage,
        showToast,

        resetToDefaults
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = (): CompanyContextType => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
};

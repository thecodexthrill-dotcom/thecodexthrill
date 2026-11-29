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
  HeroSlide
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
  initialAboutContent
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

  aboutContent: AboutContentConfig;
  updateAboutContent: (a: AboutContentConfig) => void;
  updateLeadershipMember: (id: string, m: Partial<LeadershipMember>) => void;
  addLeadershipMember: (m: Omit<LeadershipMember, 'id'>) => void;
  deleteLeadershipMember: (id: string) => void;
  updatePillar: (id: string, p: Partial<EngineeringPillar>) => void;
  addPillar: (p: Omit<EngineeringPillar, 'id'>) => void;
  deletePillar: (id: string) => void;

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
  if (clean === '/login' || clean === '/reset-password' || clean === '/forgot-password') {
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

  // Client hydration sync: load non-auth CMS local storage cache smoothly after mount and purge legacy auth keys
  useEffect(() => {
    try {
      companyStorageService.clearLegacyAuthStorage();
      const savedTheme = companyStorageService.getTheme();
      if (savedTheme) setTheme(savedTheme);
      const savedAuditLogs = companyStorageService.getAuditLogs();
      if (savedAuditLogs) setAuditLogs(savedAuditLogs);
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
      const savedLeads = companyStorageService.getLeads();
      if (savedLeads) setLeadsState(savedLeads);
      const savedClients = companyStorageService.getClients();
      if (savedClients) setClientsState(savedClients);
      const savedProjects = companyStorageService.getProjects();
      if (savedProjects) setProjectsState(savedProjects);
      const savedTasks = companyStorageService.getTasks();
      if (savedTasks) setTasksState(savedTasks);
      const savedNotifications = companyStorageService.getNotifications();
      if (savedNotifications) setNotificationsState(savedNotifications);
      const savedInvoices = companyStorageService.getInvoices();
      if (savedInvoices) setInvoicesState(savedInvoices);
      const savedSupportTickets = companyStorageService.getSupportTickets();
      if (savedSupportTickets) setSupportTicketsState(savedSupportTickets);
      const savedBlogArticles = companyStorageService.getBlogArticles();
      if (savedBlogArticles && savedBlogArticles.length > 0) setBlogArticlesState(savedBlogArticles);
      const savedFiles = companyStorageService.getFiles();
      if (savedFiles) setFilesState(savedFiles);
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

    // Initial canonical sync if URL was non-standard or on direct load
    if (typeof window !== 'undefined') {
      const route = pathToState(window.location.pathname);
      const canonical = stateToPath(route.tab, route.adminTab);
      if (window.location.pathname !== canonical && window.location.pathname !== '/' && window.location.pathname !== '') {
        window.history.replaceState({ tab: route.tab, adminTab: route.adminTab }, '', canonical);
      }
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Real-Time Supabase Cloud Database Hydration & Multi-Device Sync
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const hydrateFromSupabase = async () => {
      try {
        const cloudData = await supabaseStorageService.fetchAllModulesFromCloud();
        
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
        if (Array.isArray(cloudData['hero-slides']) && cloudData['hero-slides'].length > 0) {
          setHeroSlides(cloudData['hero-slides']);
          companyStorageService.saveHeroSlides(cloudData['hero-slides']);
        }
        if (Array.isArray(cloudData['services']) && cloudData['services'].length > 0) {
          setServicesState(cloudData['services']);
          companyStorageService.saveServices(cloudData['services']);
        }
        if (Array.isArray(cloudData['case-studies']) && cloudData['case-studies'].length > 0) {
          setCaseStudiesState(cloudData['case-studies']);
          companyStorageService.saveCaseStudies(cloudData['case-studies']);
        }
        if (Array.isArray(cloudData['tech-stack']) && cloudData['tech-stack'].length > 0) {
          setTechStackState(cloudData['tech-stack']);
          companyStorageService.saveTechStack(cloudData['tech-stack']);
        }
        if (Array.isArray(cloudData['testimonials']) && cloudData['testimonials'].length > 0) {
          setTestimonialsState(cloudData['testimonials']);
          companyStorageService.saveTestimonials(cloudData['testimonials']);
        }
        if (Array.isArray(cloudData['leads'])) {
          setLeadsState(cloudData['leads']);
          companyStorageService.saveLeads(cloudData['leads']);
        }
        if (Array.isArray(cloudData['clients'])) {
          setClientsState(cloudData['clients']);
          companyStorageService.saveClients(cloudData['clients']);
        }
        if (Array.isArray(cloudData['projects'])) {
          setProjectsState(cloudData['projects']);
          companyStorageService.saveProjects(cloudData['projects']);
        }
        if (Array.isArray(cloudData['tasks'])) {
          setTasksState(cloudData['tasks']);
          companyStorageService.saveTasks(cloudData['tasks']);
        }
        if (Array.isArray(cloudData['invoices'])) {
          setInvoicesState(cloudData['invoices']);
          companyStorageService.saveInvoices(cloudData['invoices']);
        }
        if (Array.isArray(cloudData['support-tickets'])) {
          setSupportTicketsState(cloudData['support-tickets']);
          companyStorageService.saveSupportTickets(cloudData['support-tickets']);
        }
        if (Array.isArray(cloudData['blog-articles'])) {
          setBlogArticlesState(cloudData['blog-articles']);
          companyStorageService.saveBlogArticles(cloudData['blog-articles']);
        }
        if (Array.isArray(cloudData['files'])) {
          setFilesState(cloudData['files']);
          companyStorageService.saveFiles(cloudData['files']);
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
      }

      // Realtime listener for cross-device sync (phone <-> laptop)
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
          case 'testimonials':
            if (Array.isArray(content)) {
              setTestimonialsState(content);
              companyStorageService.saveTestimonials(content);
            }
            break;
          case 'leads':
            if (Array.isArray(content)) {
              setLeadsState(content);
              companyStorageService.saveLeads(content);
            }
            break;
          case 'clients':
            if (Array.isArray(content)) {
              setClientsState(content);
              companyStorageService.saveClients(content);
            }
            break;
          case 'projects':
            if (Array.isArray(content)) {
              setProjectsState(content);
              companyStorageService.saveProjects(content);
            }
            break;
          case 'tasks':
            if (Array.isArray(content)) {
              setTasksState(content);
              companyStorageService.saveTasks(content);
            }
            break;
          case 'invoices':
            if (Array.isArray(content)) {
              setInvoicesState(content);
              companyStorageService.saveInvoices(content);
            }
            break;
          case 'support-tickets':
            if (Array.isArray(content)) {
              setSupportTicketsState(content);
              companyStorageService.saveSupportTickets(content);
            }
            break;
          case 'blog-articles':
            if (Array.isArray(content)) {
              setBlogArticlesState(content);
              companyStorageService.saveBlogArticles(content);
            }
            break;
          case 'files':
            if (Array.isArray(content)) {
              setFilesState(content);
              companyStorageService.saveFiles(content);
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

  const persistCloudModule = (
    slug: string,
    title: string,
    data: unknown,
    successToast?: string,
  ) => {
    void supabaseStorageService.saveModuleToCloud(slug, title, data).then((res) => {
      if (!res.ok) {
        showToast(res.error || `Failed to save ${title} to Supabase.`);
      } else if (successToast) {
        showToast(successToast);
      }
    });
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

  // CMS Updates
  const updateSettings = (s: CompanySettings) => {
    if (!ensureSuperAdmin('update company settings')) return;
    setSettingsState(s);
    companyStorageService.saveSettings(s);
    persistCloudModule('company-settings', 'Company Settings', s);
    addAuditLog('SETTINGS_UPDATED', 'Updated platform company settings & metadata.');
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
    const updated = heroSlides.map(slide => slide.id === id ? { ...slide, ...s } : slide);
    setHeroSlides(updated);
    companyStorageService.saveHeroSlides(updated);
    persistCloudModule('hero-slides', 'Hero Showcase Slides', updated, 'Hero media slide updated & synced to cloud.');
    addAuditLog('HERO_SLIDE_UPDATED', `Updated hero slide ID ${id}`);
  };

  const addHeroSlide = (s: Omit<HeroSlide, 'id'>) => {
    if (!ensureSuperAdmin('add hero slide')) return;
    const newSlide: HeroSlide = {
      ...s,
      id: `slide-${Date.now()}`
    };
    const updated = [...heroSlides, newSlide];
    setHeroSlides(updated);
    companyStorageService.saveHeroSlides(updated);
    persistCloudModule('hero-slides', 'Hero Showcase Slides', updated, 'Hero media slide published & synced to cloud.');
    addAuditLog('HERO_SLIDE_ADDED', `Published new hero slide: ${s.title}`);
  };

  const deleteHeroSlide = (id: string) => {
    if (!ensureSuperAdmin('delete hero slide')) return;
    const updated = heroSlides.filter(slide => slide.id !== id);
    setHeroSlides(updated);
    companyStorageService.saveHeroSlides(updated);
    persistCloudModule('hero-slides', 'Hero Showcase Slides', updated, 'Hero media slide deleted & synced to cloud.');
    addAuditLog('HERO_SLIDE_DELETED', `Deleted hero slide ID ${id}`);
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
    const newS: CompanyServiceItem = { ...s, id: `srv-${Date.now()}` };
    const updated = [newS, ...services];
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    persistCloudModule('services', 'Engineering Services', updated, 'Service published & synced to cloud.');
    addAuditLog('SERVICE_ADDED', `New service added: ${s.title}`);
  };

  const updateService = (id: string, s: Partial<CompanyServiceItem>) => {
    if (!ensureSuperAdmin('update service')) return;
    const updated = services.map(item => item.id === id ? { ...item, ...s } : item);
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    persistCloudModule('services', 'Engineering Services', updated, 'Service updated & synced to cloud.');
    addAuditLog('SERVICE_UPDATED', `Service updated ID: ${id}`);
  };

  const deleteService = (id: string) => {
    if (!ensureSuperAdmin('delete service')) return;
    const updated = services.filter(s => s.id !== id);
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    persistCloudModule('services', 'Engineering Services', updated, 'Service deleted & synced to cloud.');
    addAuditLog('SERVICE_DELETED', `Service deleted ID: ${id}`);
  };

  const updateCaseStudies = (c: CaseStudyItem[]) => {
    if (!ensureSuperAdmin('update case studies')) return;
    setCaseStudiesState(c);
    companyStorageService.saveCaseStudies(c);
    persistCloudModule('case-studies', 'Verified Case Studies & Projects', c, 'Case studies updated & synced to cloud.');
  };

  const addCaseStudy = (c: Omit<CaseStudyItem, 'id'>) => {
    if (!ensureSuperAdmin('add case study')) return;
    const newC: CaseStudyItem = { ...c, id: `cs-${Date.now()}` };
    const updated = [newC, ...caseStudies];
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    persistCloudModule('case-studies', 'Verified Case Studies & Projects', updated, 'Case study added & synced to cloud.');
    addAuditLog('CASE_STUDY_ADDED', `Case study published: ${c.title}`);
  };

  const updateCaseStudy = (id: string, c: Partial<CaseStudyItem>) => {
    if (!ensureSuperAdmin('update case study')) return;
    const updated = caseStudies.map(item => item.id === id ? { ...item, ...c } : item);
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    persistCloudModule('case-studies', 'Verified Case Studies & Projects', updated, 'Case study updated & synced to cloud.');
    addAuditLog('CASE_STUDY_UPDATED', `Case study updated ID: ${id}`);
  };

  const deleteCaseStudy = (id: string) => {
    if (!ensureSuperAdmin('delete case study')) return;
    const updated = caseStudies.filter(c => c.id !== id);
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    persistCloudModule('case-studies', 'Verified Case Studies & Projects', updated, 'Case study removed & synced to cloud.');
    addAuditLog('CASE_STUDY_DELETED', `Case study deleted ID: ${id}`);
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
    persistCloudModule('verifications', 'Authenticity & IP Verifications', updated, `Verification record ${v.verificationCode} issued & synced to cloud.`);
    addAuditLog('VERIFICATION_RECORD_ISSUED', `Issued tamper-proof record: ${v.verificationCode} for ${v.recipientName}`);
    return newV;
  };

  const updateVerification = (id: string, v: Partial<VerificationRecord>) => {
    if (!ensureSuperAdmin('update verification record')) return;
    const updated = verifications.map(item => item.id === id ? { ...item, ...v } : item);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    persistCloudModule('verifications', 'Authenticity & IP Verifications', updated, 'Verification record updated & synced to cloud.');
    addAuditLog('VERIFICATION_UPDATED', `Verification record updated ID: ${id}`);
  };

  const deleteVerification = (id: string) => {
    if (!ensureSuperAdmin('delete verification record')) return;
    const updated = verifications.filter(v => v.id !== id);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    persistCloudModule('verifications', 'Authenticity & IP Verifications', updated, 'Verification record deleted & synced to cloud.');
    addAuditLog('VERIFICATION_RECORD_REVOKED', `Revoked verification record ID: ${id}`);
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
    const newTs: TechStackItem = { ...ts, id: `tech-${Date.now()}` };
    const updated = [...techStack, newTs];
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    persistCloudModule('tech-stack', 'Enterprise Technology Stack Matrix', updated, 'Technology added to matrix & synced to cloud.');
  };

  const updateTechItem = (id: string, ts: Partial<TechStackItem>) => {
    if (!ensureSuperAdmin('update tech stack item')) return;
    const updated = techStack.map(item => item.id === id ? { ...item, ...ts } : item);
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    persistCloudModule('tech-stack', 'Enterprise Technology Stack Matrix', updated, 'Tech matrix updated & synced to cloud.');
    addAuditLog('TECH_ITEM_UPDATED', `Tech stack item updated ID: ${id}`);
  };

  const deleteTechItem = (id: string) => {
    if (!ensureSuperAdmin('delete tech stack item')) return;
    const updated = techStack.filter(t => t.id !== id);
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    persistCloudModule('tech-stack', 'Enterprise Technology Stack Matrix', updated, 'Technology removed & synced to cloud.');
  };

  // Leads CRM (submitLead is public intake, update/delete strictly Super Admin)
  const submitLead = (lead: Omit<LeadItem, 'id' | 'status' | 'submittedAt'>) => {
    const timestampStr = new Date().toLocaleString('en-US');
    const recipients = leadEmailService.getRecipients();
    const newLead: LeadItem = {
      ...lead,
      id: `lead-${Date.now()}`,
      status: 'New',
      submittedAt: timestampStr,
      emailDispatched: true,
      notifiedRecipients: recipients
    };
    const updated = [newLead, ...leads];
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    void fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLead),
    }).catch((err) => {
      console.warn('[TheCodexThrill Lead Persist Error]', err);
    });

    // Asynchronously dispatch full email details to authorized notification recipients
    leadEmailService.sendLeadEmailNotification(newLead).then(res => {
      console.info('[TheCodexThrill Lead Dispatched]', res);
    }).catch(err => {
      console.warn('[TheCodexThrill Lead Dispatch Error]', err);
    });

    // Also trigger live notification in Admin Panel
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'SYSTEM',
      title: `New Website Lead: ${lead.clientName}`,
      description: `${lead.clientName} (${lead.company || 'Enterprise Enquiry'}) submitted ${lead.serviceInterested || 'General Enquiry'}. Full details dispatched to notification desk.`,
      timestamp: timestampStr,
      isRead: false,
      actionTab: 'leads'
    };
    const updatedNotifs = [newNotif, ...notifications];
    setNotificationsState(updatedNotifs);
    companyStorageService.saveNotifications(updatedNotifs);

    addAuditLog(
      'INBOUND_LEAD_RECEIVED',
      `Inbound enquiry received from ${lead.clientName} (${lead.company || lead.email}). Dispatched to notification desk.`
    );
    showToast('Inquiry received! Full details routed directly to Super Admin & TheCodexThrill engineering desk.');
  };

  const resendLeadEmailNotification = async (leadId: string): Promise<boolean> => {
    const target = leads.find(l => l.id === leadId);
    if (!target) {
      showToast('Lead record not found.');
      return false;
    }
    const res = await leadEmailService.sendLeadEmailNotification(target);
    addAuditLog('LEAD_EMAIL_RESENT', `Lead #${leadId} (${target.clientName}) details resent to notification desk.`);
    showToast('Lead notification dispatched to verified administrators.');
    return res.success;
  };

  const updateLead = (id: string, lead: Partial<LeadItem>) => {
    if (!ensureSuperAdmin('update lead information')) return;
    const updated = leads.map(l => l.id === id ? { ...l, ...lead } : l);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    persistCloudModule('leads', 'Client Inbound Leads CRM', updated, 'Lead details updated & synced to cloud.');
    addAuditLog('LEAD_UPDATED', `Lead ${id} information updated.`);
  };

  const updateLeadStatus = (id: string, status: LeadItem['status']) => {
    if (!ensureSuperAdmin('update lead status')) return;
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    persistCloudModule('leads', 'Client Inbound Leads CRM', updated, `Lead status updated to ${status} & synced to cloud.`);
    addAuditLog('LEAD_STATUS_UPDATED', `Lead ${id} status updated to ${status}.`);
  };

  const deleteLead = (id: string) => {
    if (!ensureSuperAdmin('delete lead')) return;
    const updated = leads.filter(l => l.id !== id);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    persistCloudModule('leads', 'Client Inbound Leads CRM', updated, 'Lead archived & synced to cloud.');
  };

  // Clients
  const addClient = (c: Omit<ClientAccount, 'id' | 'joinedDate'>) => {
    if (!ensureSuperAdmin('create client account')) return;
    const newClient: ClientAccount = {
      ...c,
      id: `client-${Date.now()}`,
      joinedDate: new Date().toLocaleDateString('en-US')
    };
    const updated = [newClient, ...clients];
    setClientsState(updated);
    companyStorageService.saveClients(updated);
    persistCloudModule('clients', 'Client Accounts & Organizations', updated, `Client account ${c.name} created successfully & synced to cloud.`);
    addAuditLog('CLIENT_ACCOUNT_CREATED', `Created client account for ${c.name} (${c.contactEmail}).`);
  };

  const updateClient = (id: string, c: Partial<ClientAccount>) => {
    if (!ensureSuperAdmin('update client account')) return;
    const updated = clients.map(client => client.id === id ? { ...client, ...c } : client);
    setClientsState(updated);
    companyStorageService.saveClients(updated);
    persistCloudModule('clients', 'Client Accounts & Organizations', updated, 'Client account updated & synced to cloud.');
    addAuditLog('CLIENT_UPDATED', `Client account updated ID: ${id}`);
  };

  const deleteClient = (id: string) => {
    if (!ensureSuperAdmin('delete client account')) return;
    const updated = clients.filter(c => c.id !== id);
    setClientsState(updated);
    companyStorageService.saveClients(updated);
    persistCloudModule('clients', 'Client Accounts & Organizations', updated, 'Client account archived & synced to cloud.');
  };

  // Projects
  const addProject = (p: Omit<ProjectItem, 'id'>) => {
    if (!ensureSuperAdmin('initialize project')) return;
    const newProj: ProjectItem = {
      ...p,
      id: `proj-${Date.now()}`
    };
    const updated = [newProj, ...projects];
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    persistCloudModule('projects', 'Engineering Deliverables & Projects', updated, `Project ${p.name} created & synced to cloud.`);
    addAuditLog('PROJECT_INITIALIZED', `Initialized engineering project ${p.name} for ${p.clientOrg}.`);
  };

  const updateProject = (id: string, p: Partial<ProjectItem>) => {
    if (!ensureSuperAdmin('update project')) return;
    const updated = projects.map(proj => proj.id === id ? { ...proj, ...p } : proj);
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    persistCloudModule('projects', 'Engineering Deliverables & Projects', updated, 'Project updated & synced to cloud.');
    addAuditLog('PROJECT_UPDATED', `Project updated ID: ${id}`);
  };

  const deleteProject = (id: string) => {
    if (!ensureSuperAdmin('delete project')) return;
    const updated = projects.filter(p => p.id !== id);
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    persistCloudModule('projects', 'Engineering Deliverables & Projects', updated, 'Project removed & synced to cloud.');
    addAuditLog('PROJECT_DELETED', `Project deleted ID: ${id}`);
  };

  const updateProjectProgress = (id: string, progress: number, status?: ProjectItem['status']) => {
    if (!ensureSuperAdmin('update project progress')) return;
    const updated = projects.map(p => {
      if (p.id === id) {
        return {
          ...p,
          progress,
          status: status || (progress >= 100 ? 'COMPLETED' : 'IN_PROGRESS')
        };
      }
      return p;
    });
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    persistCloudModule('projects', 'Engineering Deliverables & Projects', updated, 'Project progress updated & synced to cloud.');
  };

  // Tasks
  const addTask = (t: Omit<TaskItem, 'id'>) => {
    if (!ensureSuperAdmin('assign task')) return;
    const newTask: TaskItem = {
      ...t,
      id: `task-${Date.now()}`
    };
    const updated = [newTask, ...tasks];
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    persistCloudModule('tasks', 'Sprint Tasks & Backlog', updated, `Task assigned to ${t.assignee} & synced to cloud.`);
  };

  const updateTask = (id: string, t: Partial<TaskItem>) => {
    if (!ensureSuperAdmin('update task')) return;
    const updated = tasks.map(task => task.id === id ? { ...task, ...t } : task);
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    persistCloudModule('tasks', 'Sprint Tasks & Backlog', updated, 'Task updated & synced to cloud.');
  };

  const deleteTask = (id: string) => {
    if (!ensureSuperAdmin('delete task')) return;
    const updated = tasks.filter(t => t.id !== id);
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    persistCloudModule('tasks', 'Sprint Tasks & Backlog', updated, 'Task removed & synced to cloud.');
  };

  const toggleTaskStatus = (id: string) => {
    if (!ensureSuperAdmin('toggle task status')) return;
    const updated = tasks.map(t => {
      if (t.id === id) {
        const nextStatus: TaskItem['status'] = t.status === 'DONE' ? 'IN_PROGRESS' : 'DONE';
        return { ...t, status: nextStatus };
      }
      return t;
    });
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    persistCloudModule('tasks', 'Sprint Tasks & Backlog', updated);
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    setNotificationsState(updated);
    companyStorageService.saveNotifications(updated);
  };

  const markAllNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotificationsState(updated);
    companyStorageService.saveNotifications(updated);
    showToast('All notifications marked as read.');
  };

  const deleteNotification = (id: string) => {
    if (!ensureSuperAdmin('delete notification')) return;
    const updated = notifications.filter(n => n.id !== id);
    setNotificationsState(updated);
    companyStorageService.saveNotifications(updated);
    showToast('Notification deleted.');
  };

  const clearAllNotifications = () => {
    if (!ensureSuperAdmin('clear all notifications')) return;
    setNotificationsState([]);
    companyStorageService.saveNotifications([]);
    showToast('All notifications cleared.');
  };

  // Invoices
  const addInvoice = (i: Omit<BillingInvoice, 'id'>) => {
    if (!ensureSuperAdmin('create billing invoice')) return;
    const newInv: BillingInvoice = {
      ...i,
      id: `inv-${Date.now()}`
    };
    const updated = [newInv, ...invoices];
    setInvoicesState(updated);
    companyStorageService.saveInvoices(updated);
    persistCloudModule('invoices', 'Commercial Billing & Invoices', updated, `Invoice ${i.invoiceNumber} generated & synced to cloud.`);
    addAuditLog('INVOICE_GENERATED', `Generated invoice ${i.invoiceNumber} for ${i.clientName} ($${i.amount}).`);
  };

  const updateInvoice = (id: string, i: Partial<BillingInvoice>) => {
    if (!ensureSuperAdmin('update billing invoice')) return;
    const updated = invoices.map(inv => inv.id === id ? { ...inv, ...i } : inv);
    setInvoicesState(updated);
    companyStorageService.saveInvoices(updated);
    persistCloudModule('invoices', 'Commercial Billing & Invoices', updated, 'Invoice updated & synced to cloud.');
    addAuditLog('INVOICE_UPDATED', `Invoice updated ID: ${id}`);
  };

  const deleteInvoice = (id: string) => {
    if (!ensureSuperAdmin('delete billing invoice')) return;
    const updated = invoices.filter(inv => inv.id !== id);
    setInvoicesState(updated);
    companyStorageService.saveInvoices(updated);
    persistCloudModule('invoices', 'Commercial Billing & Invoices', updated, 'Invoice removed & synced to cloud.');
    addAuditLog('INVOICE_DELETED', `Invoice deleted ID: ${id}`);
  };

  // Support Tickets
  const addSupportTicket = (st: Omit<SupportTicket, 'id' | 'createdAt'>) => {
    if (!ensureSuperAdmin('open support ticket')) return;
    const newTicket: SupportTicket = {
      ...st,
      id: `ticket-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-US')
    };
    const updated = [newTicket, ...supportTickets];
    setSupportTicketsState(updated);
    companyStorageService.saveSupportTickets(updated);
    persistCloudModule('support-tickets', 'Helpdesk Support Tickets', updated, `Support ticket ${newTicket.ticketCode} logged & synced to cloud.`);
  };

  const updateSupportTicket = (id: string, st: Partial<SupportTicket>) => {
    if (!ensureSuperAdmin('update support ticket')) return;
    const updated = supportTickets.map(ticket => ticket.id === id ? { ...ticket, ...st } : ticket);
    setSupportTicketsState(updated);
    companyStorageService.saveSupportTickets(updated);
    persistCloudModule('support-tickets', 'Helpdesk Support Tickets', updated, 'Support ticket updated & synced to cloud.');
    addAuditLog('SUPPORT_TICKET_UPDATED', `Support ticket updated ID: ${id}`);
  };

  const deleteSupportTicket = (id: string) => {
    if (!ensureSuperAdmin('delete support ticket')) return;
    const updated = supportTickets.filter(ticket => ticket.id !== id);
    setSupportTicketsState(updated);
    companyStorageService.saveSupportTickets(updated);
    persistCloudModule('support-tickets', 'Helpdesk Support Tickets', updated, 'Support ticket removed & synced to cloud.');
    addAuditLog('SUPPORT_TICKET_DELETED', `Support ticket deleted ID: ${id}`);
  };

  // Blog Articles
  const addBlogArticle = (b: Omit<BlogArticle, 'id'>) => {
    if (!ensureSuperAdmin('publish blog article')) return;
    const newBlog: BlogArticle = {
      ...b,
      id: `blog-${Date.now()}`
    };
    const updated = [newBlog, ...blogArticles];
    setBlogArticlesState(updated);
    companyStorageService.saveBlogArticles(updated);
    persistCloudModule('blog-articles', 'Technical Articles & Insights', updated, `Blog article '${b.title}' published & synced to cloud.`);
  };

  const updateBlogArticle = (id: string, b: Partial<BlogArticle>) => {
    if (!ensureSuperAdmin('update blog article')) return;
    const updated = blogArticles.map(art => art.id === id ? { ...art, ...b } : art);
    setBlogArticlesState(updated);
    companyStorageService.saveBlogArticles(updated);
    persistCloudModule('blog-articles', 'Technical Articles & Insights', updated, 'Blog article updated & synced to cloud.');
    addAuditLog('BLOG_ARTICLE_UPDATED', `Blog article updated ID: ${id}`);
  };

  const deleteBlogArticle = (id: string) => {
    if (!ensureSuperAdmin('delete blog article')) return;
    const updated = blogArticles.filter(art => art.id !== id);
    setBlogArticlesState(updated);
    companyStorageService.saveBlogArticles(updated);
    persistCloudModule('blog-articles', 'Technical Articles & Insights', updated, 'Blog article removed & synced to cloud.');
    addAuditLog('BLOG_ARTICLE_DELETED', `Blog article deleted ID: ${id}`);
  };

  // Files
  const addFile = (f: Omit<FileAsset, 'id' | 'uploadedAt'>) => {
    if (!ensureSuperAdmin('upload file asset')) return;
    const newFile: FileAsset = {
      ...f,
      id: `file-${Date.now()}`,
      uploadedAt: new Date().toLocaleDateString('en-US')
    };
    const updated = [newFile, ...files];
    setFilesState(updated);
    companyStorageService.saveFiles(updated);
    persistCloudModule('files', 'Media & Asset Library', updated, `File ${f.name} uploaded & synced to cloud.`);
  };

  const deleteFile = (id: string) => {
    if (!ensureSuperAdmin('delete file asset')) return;
    const updated = files.filter(file => file.id !== id);
    setFilesState(updated);
    companyStorageService.saveFiles(updated);
    persistCloudModule('files', 'Media & Asset Library', updated, 'File removed & synced to cloud.');
    addAuditLog('FILE_DELETED', `File deleted ID: ${id}`);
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
        revokeUserAccess,

        aboutContent,
        updateAboutContent,
        updateLeadershipMember,
        addLeadershipMember,
        deleteLeadershipMember,
        updatePillar,
        addPillar,
        deletePillar,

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

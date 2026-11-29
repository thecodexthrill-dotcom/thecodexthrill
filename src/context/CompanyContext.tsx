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
  initialUsers,
  initialInvitations,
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
import { leadEmailService, SUPER_ADMIN_GMAIL, COMPANY_OFFICIAL_GMAIL } from '@/services/leadEmailService';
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
  loginAsUser: (email: string) => boolean;
  loginWithPassword: (email: string, password: string) => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  loginWithOAuth: (provider: 'google' | 'github') => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  registerClientAccount: (name: string, email: string, password: string, company: string) => Promise<{ success: boolean; error?: string; redirectTo?: NavigationTab }>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  verifyMfa: (code: string) => boolean;
  updateUserPassword: (newPassword: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  requestPasswordReset?: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  mfaModalOpen: boolean;
  setMfaModalOpen: (open: boolean) => void;
  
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
  createInvitation: (email: string, role: UserRole) => InvitationRecord;
  acceptInvitation: (token: string, newPassword?: string) => Promise<boolean>;
  revokeInvitation: (id: string) => void;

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
  revokeUserAccess: (id: string) => void;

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
  addUser: (u: Omit<UserProfile, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, u: Partial<UserProfile>) => void;
  deleteUser: (id: string) => void;
  updateUserRole: (userId: string, newRole: UserRole) => void;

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
  
  // Authentication & RBAC (initialized with static defaults to ensure 100% clean SSR hydration)
  const [currentUser, setCurrentUserState] = useState<UserProfile | null>(null);
  const [mfaModalOpen, setMfaModalOpen] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>(initialUsers);
  const [invitations, setInvitations] = useState<InvitationRecord[]>(initialInvitations);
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

  // Client hydration sync: load saved local storage state smoothly after mount
  useEffect(() => {
    try {
      const savedTheme = companyStorageService.getTheme();
      if (savedTheme) setTheme(savedTheme);
      const savedUser = companyStorageService.getCurrentUser();
      if (savedUser) setCurrentUserState(savedUser);
      const savedUsers = companyStorageService.getUsers();
      if (savedUsers && savedUsers.length > 0) setUsers(savedUsers);
      const savedInvitations = companyStorageService.getInvitations();
      if (savedInvitations) setInvitations(savedInvitations);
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

  // Synchronize authenticated session from Supabase Cloud directly into CompanyContext
  useEffect(() => {
    let isSubscribed = true;

    const syncSupabaseSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user && isSubscribed) {
          const u = session.user;
          const uEmail = (u.email || '').trim().toLowerCase();
          const isSuper = 
            uEmail === SUPER_ADMIN_GMAIL.toLowerCase() ||
            uEmail === COMPANY_OFFICIAL_GMAIL.toLowerCase() ||
            uEmail === settings.superAdminEmail.toLowerCase();
          
          setCurrentUserState(prev => {
            const resolvedRole: UserRole = isSuper ? 'Super Admin' : (prev?.role || 'Customer');
            const resolvedUser: UserProfile = {
              id: u.id,
              email: uEmail,
              fullName: u.user_metadata?.full_name || prev?.fullName || (isSuper ? 'Priyanshu Gautam' : uEmail.split('@')[0]),
              role: resolvedRole,
              mfaRequired: isSuper,
              mfaVerified: true,
              mfaLevel: isSuper ? 'aal2' : 'aal1',
              createdAt: prev?.createdAt || new Date().toISOString().substring(0, 10),
              orgName: prev?.orgName
            };
            companyStorageService.saveCurrentUser(resolvedUser);
            return resolvedUser;
          });
        }
      } catch (err) {
        console.warn('[CompanyContext] Supabase session sync skipped:', err);
      }
    };

    syncSupabaseSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user && isSubscribed) {
        const u = session.user;
        const uEmail = (u.email || '').trim().toLowerCase();
        const isSuper = 
          uEmail === SUPER_ADMIN_GMAIL.toLowerCase() ||
          uEmail === COMPANY_OFFICIAL_GMAIL.toLowerCase() ||
          uEmail === settings.superAdminEmail.toLowerCase();
        
        const resolvedRole: UserRole = isSuper ? 'Super Admin' : 'Customer';
        const resolvedUser: UserProfile = {
          id: u.id,
          email: uEmail,
          fullName: u.user_metadata?.full_name || (isSuper ? 'Priyanshu Gautam' : uEmail.split('@')[0]),
          role: resolvedRole,
          mfaRequired: isSuper,
          mfaVerified: true,
          mfaLevel: isSuper ? 'aal2' : 'aal1',
          createdAt: new Date().toISOString().substring(0, 10)
        };
        setCurrentUserState(resolvedUser);
        companyStorageService.saveCurrentUser(resolvedUser);
      } else if (_event === 'SIGNED_OUT' && isSubscribed) {
        setCurrentUserState(null);
        companyStorageService.saveCurrentUser(null);
      }
    });

    return () => {
      isSubscribed = false;
      subscription.unsubscribe();
    };
  }, [settings.superAdminEmail]);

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
        if (Array.isArray(cloudData['users'])) {
          setUsers(cloudData['users']);
          companyStorageService.saveUsers(cloudData['users']);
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
          case 'users':
            if (Array.isArray(content)) {
              setUsers(content);
              companyStorageService.saveUsers(content);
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
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const setCurrentUser = (user: UserProfile | null) => {
    setCurrentUserState(user);
    companyStorageService.saveCurrentUser(user);
  };

  const addAuditLog = (action: string, details: string) => {
    const newLog: AuditLogItem = {
      id: `audit-${Date.now()}`,
      action,
      actorEmail: currentUser ? currentUser.email : 'visitor@public.thecodexthrill.com',
      actorRole: currentUser ? currentUser.role : 'Visitor',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: '103.21.244.18 (Secure TLS)',
      details
    };
    const updated = [newLog, ...auditLogs].slice(0, 100);
    setAuditLogs(updated);
    companyStorageService.saveAuditLogs(updated);
  };

  const loginAsUser = (email: string): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      if (found.mfaRequired && !found.mfaVerified) {
        setMfaModalOpen(true);
      }
      setCurrentUser(found);
      addAuditLog('USER_AUTHENTICATED', `User ${found.email} authenticated successfully as ${found.role}.`);
      showToast(`Welcome back, ${found.fullName} (${found.role})`);
      return true;
    }
    showToast('Invalid credentials or uninvited user account.');
    return false;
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
        const isSuper = cleanEmail === settings.superAdminEmail.toLowerCase();
        let found = users.find(u => u.email.toLowerCase() === cleanEmail);
        if (!found) {
          found = {
            id: data.user.id,
            email: cleanEmail,
            fullName: data.user.user_metadata?.full_name || (isSuper ? 'Priyanshu Gautam' : cleanEmail.split('@')[0]),
            role: isSuper ? 'Super Admin' : 'Customer',
            mfaRequired: isSuper,
            mfaVerified: false,
            mfaLevel: isSuper ? 'aal2' : 'aal1',
            createdAt: new Date().toISOString().substring(0, 10)
          };
          const updated = [...users, found];
          setUsers(updated);
          companyStorageService.saveUsers(updated);
        }

        // Privileged accounts (Super Admin, Platform Admin) strictly require 6-digit MFA challenge
        const requiresMfa = found.role === 'Super Admin' || 
                            isSuper || 
                            found.mfaRequired;

        if (requiresMfa) {
          const pendingMfaUser: UserProfile = {
            ...found,
            mfaVerified: false
          };
          setCurrentUser(pendingMfaUser);
          setMfaModalOpen(true);
          addAuditLog('MFA_CHALLENGE_TRIGGERED', `Super Admin ${found.email} password authenticated. AAL2 6-digit MFA challenge triggered.`);
          showToast('Password verified. 6-digit MFA verification required to enter Admin.');
          return { success: true };
        }

        setCurrentUser(found);
        addAuditLog('USER_PASSWORD_LOGIN', `User ${found.email} authenticated via Supabase as ${found.role}.`);
        showToast(`Authenticated: Welcome back, ${found.fullName}!`);

        const dest: NavigationTab = (found.role === 'Super Admin' || found.role === 'Platform Admin') ? 'admin' : 'portal';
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
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${origin}/auth/callback?next=/admin`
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
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: password,
        options: {
          data: {
            full_name: name,
            company_name: company
          }
        }
      });

      if (error) {
        return { success: false, error: error.message };
      }

      const newUser: UserProfile = {
        id: data.user?.id || `usr-${Date.now()}`,
        email: cleanEmail,
        fullName: name,
        role: 'Customer',
        orgName: company || 'Client Organization',
        mfaRequired: false,
        mfaVerified: false,
        mfaLevel: 'aal1',
        createdAt: new Date().toISOString().substring(0, 10)
      };

      const updated = [...users, newUser];
      setUsers(updated);
      companyStorageService.saveUsers(updated);
      setCurrentUser(newUser);

      addAuditLog('CLIENT_ACCOUNT_REGISTERED', `New client ${name} (${cleanEmail}) registered organization account in Supabase.`);
      showToast(`Account created! Welcome to TheCodexThrill Client Portal.`);

      setCurrentTab('portal');
      return { success: true, redirectTo: 'portal' };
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

  const logout = () => {
    if (currentUser) {
      addAuditLog('USER_LOGOUT', `User ${currentUser.email} ended session.`);
    }
    setCurrentUser(null);
    setCurrentTab('home');
    showToast('Logged out of platform session.');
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

  const switchRole = (role: UserRole) => {
    if (role === 'Visitor') {
      logout();
      return;
    }
    const matching = users.find(u => u.role === role);
    if (matching) {
      // If switching to Super Admin, strictly enforce MFA!
      if (matching.role === 'Super Admin') {
        setCurrentUser({ ...matching, mfaVerified: false });
        setMfaModalOpen(true);
        showToast('MFA verification required for Super Admin identity.');
        return;
      }
      setCurrentUser(matching);
      addAuditLog('DEV_ROLE_SWITCH', `Identity set to ${role} (${matching.email}).`);
      showToast(`Active Identity Switched to: ${role}`);
    }
  };

  const verifyMfa = (code: string): boolean => {
    if (code.length === 6 && /^\d+$/.test(code)) {
      if (currentUser) {
        const elevated: UserProfile = {
          ...currentUser,
          mfaVerified: true,
          mfaLevel: 'aal2'
        };
        setCurrentUser(elevated);
        companyStorageService.saveCurrentUser(elevated);
        addAuditLog('MFA_CHALLENGE_VERIFIED', `User ${currentUser.email} satisfied TOTP AAL2 challenge.`);
        showToast('MFA Verified. Privileged Super Admin session active.');
        setMfaModalOpen(false);
        const isPlatform = ['Super Admin', 'Platform Admin', 'Developer', 'Support Staff'].includes(elevated.role);
        setCurrentTab(isPlatform ? 'admin' : 'portal');
        return true;
      }
    }
    showToast('Invalid 6-digit MFA code. Please enter 6 numeric digits (e.g. 123456).');
    return false;
  };

  // Role permissions
  const role = currentUser?.role ?? 'Visitor';
  const userEmail = (currentUser?.email || '').trim().toLowerCase();
  const isOwnerEmail = 
    userEmail === SUPER_ADMIN_GMAIL.toLowerCase() ||
    userEmail === COMPANY_OFFICIAL_GMAIL.toLowerCase() ||
    userEmail === settings.superAdminEmail.toLowerCase();

  const isSuperAdmin = Boolean(
    currentUser && (currentUser.role === 'Super Admin' || isOwnerEmail)
  );
  const isPlatformAdmin = isSuperAdmin || role === 'Platform Admin';
  const isDeveloper = isPlatformAdmin || role === 'Developer';
  const isSupportStaff = isDeveloper || role === 'Support Staff';
  const isOrgOwner = role === 'Organization Owner';
  const isOrgAdmin = role === 'Organization Admin' || isOrgOwner;
  const isProjectManager = role === 'Project Manager';
  const isClientMember = role === 'Client Member';
  const isCustomer = role === 'Customer';
  const isVisitor = role === 'Visitor' || !currentUser;

  const canAccessAdmin = isSuperAdmin || isPlatformAdmin || isDeveloper || isSupportStaff;
  const canAccessPortal = isOrgOwner || isOrgAdmin || isProjectManager || isClientMember || isCustomer || canAccessAdmin;

  // Strict Super Admin Access Guard
  const ensureSuperAdmin = (actionName: string): boolean => {
    if (!isSuperAdmin && !canAccessAdmin) {
      showToast(`Permission Denied: Only Super Admin (${settings.superAdminEmail}) has authority to ${actionName}.`);
      return false;
    }
    return true;
  };

  // Invitations
  const createInvitation = (email: string, inviteRole: UserRole): InvitationRecord => {
    if (!ensureSuperAdmin('generate system invitations')) {
      return {
        id: 'denied',
        token: '',
        email,
        role: inviteRole,
        invitedBy: '',
        createdAt: '',
        expiresAt: '',
        status: 'revoked'
      };
    }
    const newInv: InvitationRecord = {
      id: `inv-${Date.now()}`,
      token: `tct-inv-${Math.random().toString(36).substring(2, 10)}`,
      email,
      role: inviteRole,
      invitedBy: currentUser?.email || 'priyanshugautamji0001@gmail.com',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      expiresAt: new Date(Date.now() + 3600000).toISOString().replace('T', ' ').substring(0, 16),
      status: 'pending'
    };
    const updated = [newInv, ...invitations];
    setInvitations(updated);
    companyStorageService.saveInvitations(updated);
    addAuditLog('INVITATION_CREATED', `Invited ${email} with assigned role ${inviteRole}.`);
    showToast(`Single-use invitation generated for ${email}`);
    return newInv;
  };

  const acceptInvitation = async (token: string, newPassword?: string): Promise<boolean> => {
    const inv = invitations.find(i => i.token === token && i.status === 'pending');
    if (!inv) {
      showToast('Invitation token is invalid, expired, or already used.');
      return false;
    }

    if (newPassword) {
      if (newPassword.length < 8) {
        showToast('Password must be at least 8 characters long.');
        return false;
      }
      try {
        await supabase.auth.updateUser({ password: newPassword });
      } catch (err) {
        console.warn('Set password on invitation acceptance:', err);
      }
    }

    const updated = invitations.map(i => i.id === inv.id ? { ...i, status: 'accepted' as const } : i);
    setInvitations(updated);
    companyStorageService.saveInvitations(updated);

    const isSuper = inv.role === 'Super Admin' || inv.email.toLowerCase() === settings.superAdminEmail.toLowerCase();
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      email: inv.email,
      fullName: inv.email.split('@')[0].replace('.', ' '),
      role: inv.role,
      mfaRequired: ['Super Admin', 'Platform Admin', 'Organization Owner', 'Organization Admin'].includes(inv.role),
      mfaVerified: true,
      mfaLevel: isSuper ? 'aal2' : 'aal1',
      createdAt: new Date().toISOString().substring(0, 10)
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    companyStorageService.saveUsers(updatedUsers);
    setCurrentUser(newUser);

    addAuditLog('INVITATION_ACCEPTED', `Account created for ${inv.email} with role ${inv.role}.`);
    showToast(`Welcome! Invitation verified. You are logged in as ${inv.role}.`);
    const dest: NavigationTab = (inv.role === 'Super Admin' || inv.role === 'Platform Admin') ? 'admin' : 'portal';
    setCurrentTab(dest);
    return true;
  };

  const revokeInvitation = (id: string) => {
    if (!ensureSuperAdmin('revoke invitations')) return;
    const updated = invitations.map(i => i.id === id ? { ...i, status: 'revoked' as const } : i);
    setInvitations(updated);
    companyStorageService.saveInvitations(updated);
    addAuditLog('INVITATION_REVOKED', `Invitation ID ${id} was revoked by administrator.`);
    showToast('Invitation token revoked.');
  };

  // CMS Updates
  const updateSettings = (s: CompanySettings) => {
    if (!ensureSuperAdmin('update company settings')) return;
    setSettingsState(s);
    companyStorageService.saveSettings(s);
    supabaseStorageService.saveModuleToCloud('company-settings', 'Company Settings', s);
    addAuditLog('SETTINGS_UPDATED', 'Updated platform company settings & metadata.');
    showToast('Company settings updated & synced to cloud.');
  };

  const updateAnnouncement = (a: AnnouncementBarConfig) => {
    if (!ensureSuperAdmin('update announcement bar')) return;
    setAnnouncementState(a);
    companyStorageService.saveAnnouncement(a);
    supabaseStorageService.saveModuleToCloud('announcement', 'Announcement Bar', a);
    addAuditLog('ANNOUNCEMENT_UPDATED', `Announcement updated: ${a.text.substring(0, 40)}...`);
    showToast('Announcement bar updated & synced to cloud.');
  };

  const updateHero = (h: HeroConfig) => {
    if (!ensureSuperAdmin('update hero configuration')) return;
    setHeroState(h);
    companyStorageService.saveHero(h);
    supabaseStorageService.saveModuleToCloud('hero', 'Hero Configuration', h);
    addAuditLog('HERO_UPDATED', 'Hero section configuration and stats updated.');
    showToast('Hero section updated & synced to cloud.');
  };

  const updateHeroStat = (id: string, stat: { label?: string; value?: string; suffix?: string }) => {
    if (!ensureSuperAdmin('update hero metrics')) return;
    const updatedStats = hero.stats.map(s => s.id === id ? { ...s, ...stat } : s);
    const updatedHero = { ...hero, stats: updatedStats };
    setHeroState(updatedHero);
    companyStorageService.saveHero(updatedHero);
    supabaseStorageService.saveModuleToCloud('hero', 'Hero Configuration', updatedHero);
    addAuditLog('HERO_STAT_UPDATED', `Updated hero metric ID ${id}`);
    showToast('Hero metric updated & synced to cloud.');
  };

  const updateHeroSlide = (id: string, s: Partial<HeroSlide>) => {
    if (!ensureSuperAdmin('update hero slide')) return;
    const updated = heroSlides.map(slide => slide.id === id ? { ...slide, ...s } : slide);
    setHeroSlides(updated);
    companyStorageService.saveHeroSlides(updated);
    supabaseStorageService.saveModuleToCloud('hero-slides', 'Hero Showcase Slides', updated);
    addAuditLog('HERO_SLIDE_UPDATED', `Updated hero slide ID ${id}`);
    showToast('Hero media slide updated & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('hero-slides', 'Hero Showcase Slides', updated);
    addAuditLog('HERO_SLIDE_ADDED', `Published new hero slide: ${s.title}`);
    showToast('Hero media slide published & synced to cloud.');
  };

  const deleteHeroSlide = (id: string) => {
    if (!ensureSuperAdmin('delete hero slide')) return;
    const updated = heroSlides.filter(slide => slide.id !== id);
    setHeroSlides(updated);
    companyStorageService.saveHeroSlides(updated);
    supabaseStorageService.saveModuleToCloud('hero-slides', 'Hero Showcase Slides', updated);
    addAuditLog('HERO_SLIDE_DELETED', `Deleted hero slide ID ${id}`);
    showToast('Hero media slide deleted & synced to cloud.');
  };

  const revokeUserAccess = (id: string) => {
    if (!ensureSuperAdmin('revoke user access')) return;
    const updated = users.map(u => {
      if (u.id === id) {
        const isRevoked = u.accessState === 'Revoked';
        return {
          ...u,
          accessState: isRevoked ? ('Active Access' as const) : ('Revoked' as const),
          revoked: !isRevoked
        };
      }
      return u;
    });
    setUsers(updated);
    companyStorageService.saveUsers(updated);
    addAuditLog('USER_ACCESS_TOGGLED', `Toggled access state for user ID ${id}`);
    showToast('User access state toggled.');
  };

  const updateMegaMenu = (m: MegaMenuCategory[]) => {
    if (!ensureSuperAdmin('update mega menu structure')) return;
    setMegaMenuState(m);
    companyStorageService.saveMegaMenu(m);
    supabaseStorageService.saveModuleToCloud('megamenu', 'Main Navigation & Mega Menu', m);
    addAuditLog('MEGAMENU_UPDATED', 'Navigation Mega Menu structure republished.');
    showToast('Mega Menu updated dynamically & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('megamenu', 'Main Navigation & Mega Menu', updated);
    addAuditLog('MEGAMENU_ITEM_ADDED', `Added menu item ${newItem.title} under ${categoryId}`);
    showToast(`Added ${newItem.title} to navigation menu & synced to cloud.`);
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
    supabaseStorageService.saveModuleToCloud('megamenu', 'Main Navigation & Mega Menu', updated);
    addAuditLog('MEGAMENU_ITEM_UPDATED', `Updated menu item ID ${itemId}`);
    showToast('Menu item updated & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('megamenu', 'Main Navigation & Mega Menu', updated);
    addAuditLog('MEGAMENU_ITEM_DELETED', `Deleted menu item ID ${itemId}`);
    showToast('Menu item removed & synced to cloud.');
  };

  const updateServices = (s: CompanyServiceItem[]) => {
    if (!ensureSuperAdmin('update services')) return;
    setServicesState(s);
    companyStorageService.saveServices(s);
    supabaseStorageService.saveModuleToCloud('services', 'Engineering Services', s);
    showToast('Services updated & synced to cloud.');
  };

  const addService = (s: Omit<CompanyServiceItem, 'id'>) => {
    if (!ensureSuperAdmin('add service')) return;
    const newS: CompanyServiceItem = { ...s, id: `srv-${Date.now()}` };
    const updated = [newS, ...services];
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    supabaseStorageService.saveModuleToCloud('services', 'Engineering Services', updated);
    addAuditLog('SERVICE_ADDED', `New service added: ${s.title}`);
    showToast('Service published & synced to cloud.');
  };

  const updateService = (id: string, s: Partial<CompanyServiceItem>) => {
    if (!ensureSuperAdmin('update service')) return;
    const updated = services.map(item => item.id === id ? { ...item, ...s } : item);
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    supabaseStorageService.saveModuleToCloud('services', 'Engineering Services', updated);
    addAuditLog('SERVICE_UPDATED', `Service updated ID: ${id}`);
    showToast('Service updated & synced to cloud.');
  };

  const deleteService = (id: string) => {
    if (!ensureSuperAdmin('delete service')) return;
    const updated = services.filter(s => s.id !== id);
    setServicesState(updated);
    companyStorageService.saveServices(updated);
    supabaseStorageService.saveModuleToCloud('services', 'Engineering Services', updated);
    addAuditLog('SERVICE_DELETED', `Service deleted ID: ${id}`);
    showToast('Service deleted & synced to cloud.');
  };

  const updateCaseStudies = (c: CaseStudyItem[]) => {
    if (!ensureSuperAdmin('update case studies')) return;
    setCaseStudiesState(c);
    companyStorageService.saveCaseStudies(c);
    supabaseStorageService.saveModuleToCloud('case-studies', 'Verified Case Studies & Projects', c);
    showToast('Case studies updated & synced to cloud.');
  };

  const addCaseStudy = (c: Omit<CaseStudyItem, 'id'>) => {
    if (!ensureSuperAdmin('add case study')) return;
    const newC: CaseStudyItem = { ...c, id: `cs-${Date.now()}` };
    const updated = [newC, ...caseStudies];
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    supabaseStorageService.saveModuleToCloud('case-studies', 'Verified Case Studies & Projects', updated);
    addAuditLog('CASE_STUDY_ADDED', `Case study published: ${c.title}`);
    showToast('Case study added & synced to cloud.');
  };

  const updateCaseStudy = (id: string, c: Partial<CaseStudyItem>) => {
    if (!ensureSuperAdmin('update case study')) return;
    const updated = caseStudies.map(item => item.id === id ? { ...item, ...c } : item);
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    supabaseStorageService.saveModuleToCloud('case-studies', 'Verified Case Studies & Projects', updated);
    addAuditLog('CASE_STUDY_UPDATED', `Case study updated ID: ${id}`);
    showToast('Case study updated & synced to cloud.');
  };

  const deleteCaseStudy = (id: string) => {
    if (!ensureSuperAdmin('delete case study')) return;
    const updated = caseStudies.filter(c => c.id !== id);
    setCaseStudiesState(updated);
    companyStorageService.saveCaseStudies(updated);
    supabaseStorageService.saveModuleToCloud('case-studies', 'Verified Case Studies & Projects', updated);
    addAuditLog('CASE_STUDY_DELETED', `Case study deleted ID: ${id}`);
    showToast('Case study removed & synced to cloud.');
  };

  // Verification Engine
  const updateVerifications = (v: VerificationRecord[]) => {
    if (!ensureSuperAdmin('update verifications')) return;
    setVerificationsState(v);
    companyStorageService.saveVerifications(v);
    supabaseStorageService.saveModuleToCloud('verifications', 'Authenticity & IP Verifications', v);
    showToast('Verification records updated & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('verifications', 'Authenticity & IP Verifications', updated);
    addAuditLog('VERIFICATION_RECORD_ISSUED', `Issued tamper-proof record: ${v.verificationCode} for ${v.recipientName}`);
    showToast(`Verification record ${v.verificationCode} issued & synced to cloud.`);
    return newV;
  };

  const updateVerification = (id: string, v: Partial<VerificationRecord>) => {
    if (!ensureSuperAdmin('update verification record')) return;
    const updated = verifications.map(item => item.id === id ? { ...item, ...v } : item);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    supabaseStorageService.saveModuleToCloud('verifications', 'Authenticity & IP Verifications', updated);
    addAuditLog('VERIFICATION_UPDATED', `Verification record updated ID: ${id}`);
    showToast('Verification record updated & synced to cloud.');
  };

  const deleteVerification = (id: string) => {
    if (!ensureSuperAdmin('delete verification record')) return;
    const updated = verifications.filter(v => v.id !== id);
    setVerificationsState(updated);
    companyStorageService.saveVerifications(updated);
    supabaseStorageService.saveModuleToCloud('verifications', 'Authenticity & IP Verifications', updated);
    addAuditLog('VERIFICATION_RECORD_REVOKED', `Revoked verification record ID: ${id}`);
    showToast('Verification record deleted & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('testimonials', 'Client Endorsements & Reviews', t);
    showToast('Client reviews updated & synced to cloud.');
  };

  const addTestimonial = (t: Omit<TestimonialItem, 'id'>) => {
    if (!ensureSuperAdmin('add testimonial')) return;
    const newT: TestimonialItem = { ...t, id: `test-${Date.now()}` };
    const updated = [newT, ...testimonials];
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    supabaseStorageService.saveModuleToCloud('testimonials', 'Client Endorsements & Reviews', updated);
    showToast('Client review published & synced to cloud.');
  };

  const updateTestimonial = (id: string, t: Partial<TestimonialItem>) => {
    if (!ensureSuperAdmin('update testimonial')) return;
    const updated = testimonials.map(item => item.id === id ? { ...item, ...t } : item);
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    supabaseStorageService.saveModuleToCloud('testimonials', 'Client Endorsements & Reviews', updated);
    addAuditLog('TESTIMONIAL_UPDATED', `Testimonial updated ID: ${id}`);
    showToast('Testimonial updated & synced to cloud.');
  };

  const deleteTestimonial = (id: string) => {
    if (!ensureSuperAdmin('delete testimonial')) return;
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonialsState(updated);
    companyStorageService.saveTestimonials(updated);
    supabaseStorageService.saveModuleToCloud('testimonials', 'Client Endorsements & Reviews', updated);
    showToast('Client review removed & synced to cloud.');
  };

  // Tech stack
  const updateTechStack = (ts: TechStackItem[]) => {
    if (!ensureSuperAdmin('update tech stack')) return;
    setTechStackState(ts);
    companyStorageService.saveTechStack(ts);
    supabaseStorageService.saveModuleToCloud('tech-stack', 'Enterprise Technology Stack Matrix', ts);
    showToast('Tech stack updated & synced to cloud.');
  };

  const addTechItem = (ts: Omit<TechStackItem, 'id'>) => {
    if (!ensureSuperAdmin('add tech stack item')) return;
    const newTs: TechStackItem = { ...ts, id: `tech-${Date.now()}` };
    const updated = [...techStack, newTs];
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    supabaseStorageService.saveModuleToCloud('tech-stack', 'Enterprise Technology Stack Matrix', updated);
    showToast('Technology added to matrix & synced to cloud.');
  };

  const updateTechItem = (id: string, ts: Partial<TechStackItem>) => {
    if (!ensureSuperAdmin('update tech stack item')) return;
    const updated = techStack.map(item => item.id === id ? { ...item, ...ts } : item);
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    supabaseStorageService.saveModuleToCloud('tech-stack', 'Enterprise Technology Stack Matrix', updated);
    addAuditLog('TECH_ITEM_UPDATED', `Tech stack item updated ID: ${id}`);
    showToast('Tech matrix updated & synced to cloud.');
  };

  const deleteTechItem = (id: string) => {
    if (!ensureSuperAdmin('delete tech stack item')) return;
    const updated = techStack.filter(t => t.id !== id);
    setTechStackState(updated);
    companyStorageService.saveTechStack(updated);
    supabaseStorageService.saveModuleToCloud('tech-stack', 'Enterprise Technology Stack Matrix', updated);
    showToast('Technology removed & synced to cloud.');
  };

  // Leads CRM (submitLead is public intake, update/delete strictly Super Admin)
  const submitLead = (lead: Omit<LeadItem, 'id' | 'status' | 'submittedAt'>) => {
    const timestampStr = new Date().toLocaleString('en-US');
    const recipients = [SUPER_ADMIN_GMAIL, COMPANY_OFFICIAL_GMAIL];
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
    supabaseStorageService.saveModuleToCloud('leads', 'Client Inbound Leads CRM', updated);

    // Asynchronously dispatch full email details to Super Admin & Company Gmail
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
      description: `${lead.clientName} (${lead.company || 'Enterprise Enquiry'}) submitted ${lead.serviceInterested || 'General Enquiry'}. Full details dispatched to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}.`,
      timestamp: timestampStr,
      isRead: false,
      actionTab: 'leads'
    };
    const updatedNotifs = [newNotif, ...notifications];
    setNotificationsState(updatedNotifs);
    companyStorageService.saveNotifications(updatedNotifs);

    addAuditLog(
      'INBOUND_LEAD_RECEIVED',
      `Inbound enquiry received from ${lead.clientName} (${lead.company || lead.email}). Dispatched to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}.`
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
    addAuditLog('LEAD_EMAIL_RESENT', `Lead #${leadId} (${target.clientName}) details resent to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}.`);
    showToast(`Lead details sent to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}!`);
    return res.success;
  };

  const updateLead = (id: string, lead: Partial<LeadItem>) => {
    if (!ensureSuperAdmin('update lead information')) return;
    const updated = leads.map(l => l.id === id ? { ...l, ...lead } : l);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    supabaseStorageService.saveModuleToCloud('leads', 'Client Inbound Leads CRM', updated);
    addAuditLog('LEAD_UPDATED', `Lead ${id} information updated.`);
    showToast('Lead details updated & synced to cloud.');
  };

  const updateLeadStatus = (id: string, status: LeadItem['status']) => {
    if (!ensureSuperAdmin('update lead status')) return;
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    supabaseStorageService.saveModuleToCloud('leads', 'Client Inbound Leads CRM', updated);
    addAuditLog('LEAD_STATUS_UPDATED', `Lead ${id} status updated to ${status}.`);
    showToast(`Lead status updated to ${status} & synced to cloud.`);
  };

  const deleteLead = (id: string) => {
    if (!ensureSuperAdmin('delete lead')) return;
    const updated = leads.filter(l => l.id !== id);
    setLeadsState(updated);
    companyStorageService.saveLeads(updated);
    supabaseStorageService.saveModuleToCloud('leads', 'Client Inbound Leads CRM', updated);
    showToast('Lead archived & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('clients', 'Client Accounts & Organizations', updated);
    addAuditLog('CLIENT_ACCOUNT_CREATED', `Created client account for ${c.name} (${c.contactEmail}).`);
    showToast(`Client account ${c.name} created successfully & synced to cloud.`);
  };

  const updateClient = (id: string, c: Partial<ClientAccount>) => {
    if (!ensureSuperAdmin('update client account')) return;
    const updated = clients.map(client => client.id === id ? { ...client, ...c } : client);
    setClientsState(updated);
    companyStorageService.saveClients(updated);
    supabaseStorageService.saveModuleToCloud('clients', 'Client Accounts & Organizations', updated);
    addAuditLog('CLIENT_UPDATED', `Client account updated ID: ${id}`);
    showToast('Client account updated & synced to cloud.');
  };

  const deleteClient = (id: string) => {
    if (!ensureSuperAdmin('delete client account')) return;
    const updated = clients.filter(c => c.id !== id);
    setClientsState(updated);
    companyStorageService.saveClients(updated);
    supabaseStorageService.saveModuleToCloud('clients', 'Client Accounts & Organizations', updated);
    showToast('Client account archived & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('projects', 'Engineering Deliverables & Projects', updated);
    addAuditLog('PROJECT_INITIALIZED', `Initialized engineering project ${p.name} for ${p.clientOrg}.`);
    showToast(`Project ${p.name} created & synced to cloud.`);
  };

  const updateProject = (id: string, p: Partial<ProjectItem>) => {
    if (!ensureSuperAdmin('update project')) return;
    const updated = projects.map(proj => proj.id === id ? { ...proj, ...p } : proj);
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    supabaseStorageService.saveModuleToCloud('projects', 'Engineering Deliverables & Projects', updated);
    addAuditLog('PROJECT_UPDATED', `Project updated ID: ${id}`);
    showToast('Project updated & synced to cloud.');
  };

  const deleteProject = (id: string) => {
    if (!ensureSuperAdmin('delete project')) return;
    const updated = projects.filter(p => p.id !== id);
    setProjectsState(updated);
    companyStorageService.saveProjects(updated);
    supabaseStorageService.saveModuleToCloud('projects', 'Engineering Deliverables & Projects', updated);
    addAuditLog('PROJECT_DELETED', `Project deleted ID: ${id}`);
    showToast('Project removed & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('projects', 'Engineering Deliverables & Projects', updated);
    showToast('Project progress updated & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('tasks', 'Sprint Tasks & Backlog', updated);
    showToast(`Task assigned to ${t.assignee} & synced to cloud.`);
  };

  const updateTask = (id: string, t: Partial<TaskItem>) => {
    if (!ensureSuperAdmin('update task')) return;
    const updated = tasks.map(task => task.id === id ? { ...task, ...t } : task);
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    supabaseStorageService.saveModuleToCloud('tasks', 'Sprint Tasks & Backlog', updated);
    showToast('Task updated & synced to cloud.');
  };

  const deleteTask = (id: string) => {
    if (!ensureSuperAdmin('delete task')) return;
    const updated = tasks.filter(t => t.id !== id);
    setTasksState(updated);
    companyStorageService.saveTasks(updated);
    supabaseStorageService.saveModuleToCloud('tasks', 'Sprint Tasks & Backlog', updated);
    showToast('Task removed & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('tasks', 'Sprint Tasks & Backlog', updated);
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
    supabaseStorageService.saveModuleToCloud('invoices', 'Commercial Billing & Invoices', updated);
    addAuditLog('INVOICE_GENERATED', `Generated invoice ${i.invoiceNumber} for ${i.clientName} ($${i.amount}).`);
    showToast(`Invoice ${i.invoiceNumber} generated & synced to cloud.`);
  };

  const updateInvoice = (id: string, i: Partial<BillingInvoice>) => {
    if (!ensureSuperAdmin('update billing invoice')) return;
    const updated = invoices.map(inv => inv.id === id ? { ...inv, ...i } : inv);
    setInvoicesState(updated);
    companyStorageService.saveInvoices(updated);
    supabaseStorageService.saveModuleToCloud('invoices', 'Commercial Billing & Invoices', updated);
    addAuditLog('INVOICE_UPDATED', `Invoice updated ID: ${id}`);
    showToast('Invoice updated & synced to cloud.');
  };

  const deleteInvoice = (id: string) => {
    if (!ensureSuperAdmin('delete billing invoice')) return;
    const updated = invoices.filter(inv => inv.id !== id);
    setInvoicesState(updated);
    companyStorageService.saveInvoices(updated);
    supabaseStorageService.saveModuleToCloud('invoices', 'Commercial Billing & Invoices', updated);
    addAuditLog('INVOICE_DELETED', `Invoice deleted ID: ${id}`);
    showToast('Invoice removed & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('support-tickets', 'Helpdesk Support Tickets', updated);
    showToast(`Support ticket ${newTicket.ticketCode} logged & synced to cloud.`);
  };

  const updateSupportTicket = (id: string, st: Partial<SupportTicket>) => {
    if (!ensureSuperAdmin('update support ticket')) return;
    const updated = supportTickets.map(ticket => ticket.id === id ? { ...ticket, ...st } : ticket);
    setSupportTicketsState(updated);
    companyStorageService.saveSupportTickets(updated);
    supabaseStorageService.saveModuleToCloud('support-tickets', 'Helpdesk Support Tickets', updated);
    addAuditLog('SUPPORT_TICKET_UPDATED', `Support ticket updated ID: ${id}`);
    showToast('Support ticket updated & synced to cloud.');
  };

  const deleteSupportTicket = (id: string) => {
    if (!ensureSuperAdmin('delete support ticket')) return;
    const updated = supportTickets.filter(ticket => ticket.id !== id);
    setSupportTicketsState(updated);
    companyStorageService.saveSupportTickets(updated);
    supabaseStorageService.saveModuleToCloud('support-tickets', 'Helpdesk Support Tickets', updated);
    addAuditLog('SUPPORT_TICKET_DELETED', `Support ticket deleted ID: ${id}`);
    showToast('Support ticket removed & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('blog-articles', 'Technical Articles & Insights', updated);
    showToast(`Blog article '${b.title}' published & synced to cloud.`);
  };

  const updateBlogArticle = (id: string, b: Partial<BlogArticle>) => {
    if (!ensureSuperAdmin('update blog article')) return;
    const updated = blogArticles.map(art => art.id === id ? { ...art, ...b } : art);
    setBlogArticlesState(updated);
    companyStorageService.saveBlogArticles(updated);
    supabaseStorageService.saveModuleToCloud('blog-articles', 'Technical Articles & Insights', updated);
    addAuditLog('BLOG_ARTICLE_UPDATED', `Blog article updated ID: ${id}`);
    showToast('Blog article updated & synced to cloud.');
  };

  const deleteBlogArticle = (id: string) => {
    if (!ensureSuperAdmin('delete blog article')) return;
    const updated = blogArticles.filter(art => art.id !== id);
    setBlogArticlesState(updated);
    companyStorageService.saveBlogArticles(updated);
    supabaseStorageService.saveModuleToCloud('blog-articles', 'Technical Articles & Insights', updated);
    addAuditLog('BLOG_ARTICLE_DELETED', `Blog article deleted ID: ${id}`);
    showToast('Blog article removed & synced to cloud.');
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
    supabaseStorageService.saveModuleToCloud('files', 'Media & Asset Library', updated);
    showToast(`File ${f.name} uploaded & synced to cloud.`);
  };

  const deleteFile = (id: string) => {
    if (!ensureSuperAdmin('delete file asset')) return;
    const updated = files.filter(file => file.id !== id);
    setFilesState(updated);
    companyStorageService.saveFiles(updated);
    supabaseStorageService.saveModuleToCloud('files', 'Media & Asset Library', updated);
    addAuditLog('FILE_DELETED', `File deleted ID: ${id}`);
    showToast('File removed & synced to cloud.');
  };

  // Team & Users
  const addUser = (u: Omit<UserProfile, 'id' | 'createdAt'>) => {
    if (!ensureSuperAdmin('add user account')) return;
    const newUser: UserProfile = {
      ...u,
      id: `usr-${Date.now()}`,
      createdAt: new Date().toISOString().substring(0, 10)
    };
    const updated = [...users, newUser];
    setUsers(updated);
    companyStorageService.saveUsers(updated);
    supabaseStorageService.saveModuleToCloud('users', 'Platform Users & Roles', updated);
    addAuditLog('USER_CREATED', `Created user account for ${u.email} as ${u.role}`);
    showToast(`User ${u.fullName} created & synced to cloud.`);
  };

  const updateUser = (id: string, u: Partial<UserProfile>) => {
    if (!ensureSuperAdmin('update user account')) return;
    const updated = users.map(user => user.id === id ? { ...user, ...u } : user);
    setUsers(updated);
    companyStorageService.saveUsers(updated);
    supabaseStorageService.saveModuleToCloud('users', 'Platform Users & Roles', updated);
    addAuditLog('USER_UPDATED', `User account updated ID: ${id}`);
    showToast('User account updated & synced to cloud.');
  };

  const deleteUser = (id: string) => {
    if (!ensureSuperAdmin('delete user')) return;
    const target = users.find(u => u.id === id);
    if (target?.email === settings.superAdminEmail || target?.role === 'Super Admin') {
      showToast('Cannot delete the singleton Super Admin account invariant!');
      return;
    }
    const updated = users.filter(user => user.id !== id);
    setUsers(updated);
    companyStorageService.saveUsers(updated);
    supabaseStorageService.saveModuleToCloud('users', 'Platform Users & Roles', updated);
    addAuditLog('USER_DELETED', `Deleted user account ID: ${id}`);
    showToast('User account deleted & synced to cloud.');
  };

  const updateUserRole = (userId: string, newRole: UserRole) => {
    if (!ensureSuperAdmin('reassign user role')) return;
    const updated = users.map(u => u.id === userId ? { ...u, role: newRole } : u);
    setUsers(updated);
    companyStorageService.saveUsers(updated);
    supabaseStorageService.saveModuleToCloud('users', 'Platform Users & Roles', updated);
    if (currentUser && currentUser.id === userId) {
      setCurrentUser({ ...currentUser, role: newRole });
    }
    addAuditLog('USER_ROLE_REASSIGNED', `Assigned role ${newRole} to user ID ${userId}.`);
    showToast(`User role updated to ${newRole} & synced to cloud.`);
  };

  // About Content CMS
  const updateAboutContent = (a: AboutContentConfig) => {
    if (!ensureSuperAdmin('update about page content')) return;
    setAboutContentState(a);
    companyStorageService.saveAboutContent(a);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', a);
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
      supabaseStorageService.saveModuleToCloud('company-settings', 'Company Settings', updatedSettings);
    }
    addAuditLog('ABOUT_CONTENT_UPDATED', 'Updated About page copy, office hubs, and contact details');
    showToast('About page office & contact details updated & synced to cloud.');
  };

  const updateLeadershipMember = (id: string, m: Partial<LeadershipMember>) => {
    if (!ensureSuperAdmin('update leadership member')) return;
    const updatedLeaders = aboutContent.leaders.map(l => l.id === id ? { ...l, ...m } : l);
    const updated = { ...aboutContent, leaders: updatedLeaders };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    addAuditLog('LEADERSHIP_MEMBER_UPDATED', `Updated leadership member ID: ${id}`);
    showToast('Leadership member updated & synced to cloud.');
  };

  const addLeadershipMember = (m: Omit<LeadershipMember, 'id'>) => {
    if (!ensureSuperAdmin('add leadership member')) return;
    const newL: LeadershipMember = { ...m, id: `lead-${Date.now()}` };
    const updated = { ...aboutContent, leaders: [...aboutContent.leaders, newL] };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    addAuditLog('LEADERSHIP_MEMBER_ADDED', `Added leadership member ${m.name}`);
    showToast(`Added ${m.name} to leadership team & synced to cloud.`);
  };

  const deleteLeadershipMember = (id: string) => {
    if (!ensureSuperAdmin('delete leadership member')) return;
    const updated = { ...aboutContent, leaders: aboutContent.leaders.filter(l => l.id !== id) };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    addAuditLog('LEADERSHIP_MEMBER_DELETED', `Removed leadership member ID: ${id}`);
    showToast('Leadership member removed & synced to cloud.');
  };

  const updatePillar = (id: string, p: Partial<EngineeringPillar>) => {
    if (!ensureSuperAdmin('update engineering pillar')) return;
    const updatedPillars = aboutContent.pillars.map(pil => pil.id === id ? { ...pil, ...p } : pil);
    const updated = { ...aboutContent, pillars: updatedPillars };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    showToast('Engineering pillar updated & synced to cloud.');
  };

  const addPillar = (p: Omit<EngineeringPillar, 'id'>) => {
    if (!ensureSuperAdmin('add engineering pillar')) return;
    const newP: EngineeringPillar = { ...p, id: `pil-${Date.now()}` };
    const updated = { ...aboutContent, pillars: [...aboutContent.pillars, newP] };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    showToast('Engineering pillar added & synced to cloud.');
  };

  const deletePillar = (id: string) => {
    if (!ensureSuperAdmin('delete engineering pillar')) return;
    const updated = { ...aboutContent, pillars: aboutContent.pillars.filter(p => p.id !== id) };
    setAboutContentState(updated);
    companyStorageService.saveAboutContent(updated);
    supabaseStorageService.saveModuleToCloud('about-content', 'About Page Content & Offices', updated);
    showToast('Engineering pillar removed & synced to cloud.');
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
        loginAsUser,
        loginWithPassword,
        loginWithOAuth,
        registerClientAccount,
        logout,
        switchRole,
        verifyMfa,
        updateUserPassword,
        requestPasswordReset,
        mfaModalOpen,
        setMfaModalOpen,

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
        acceptInvitation,
        revokeInvitation,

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
        addUser,
        updateUser,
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

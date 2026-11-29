import {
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
  UserProfile,
  InvitationRecord,
  AuditLogItem,
  ClientAccount,
  ProjectItem,
  TaskItem,
  NotificationItem,
  BillingInvoice,
  SupportTicket,
  BlogArticle,
  FileAsset,
  AboutContentConfig,
  HeroSlide
} from '@/types/company';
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

const KEYS = {
  SETTINGS: 'tct_company_settings_v3',
  ANNOUNCEMENT: 'tct_announcement_v3',
  HERO: 'tct_hero_v3',
  HERO_SLIDES: 'tct_hero_slides_v3',
  MEGAMENU: 'tct_megamenu_v3',
  SERVICES: 'tct_services_v3',
  CASE_STUDIES: 'tct_case_studies_v3',
  VERIFICATIONS: 'tct_verifications_v3',
  TESTIMONIALS: 'tct_testimonials_v3',
  TECH_STACK: 'tct_tech_stack_v3',
  LEADS: 'tct_leads_v3',
  USERS: 'tct_users_v3',
  INVITATIONS: 'tct_invitations_v3',
  AUDIT_LOGS: 'tct_audit_logs_v3',
  CLIENTS: 'tct_clients_v3',
  PROJECTS: 'tct_projects_v3',
  TASKS: 'tct_tasks_v3',
  NOTIFICATIONS: 'tct_notifications_v3',
  INVOICES: 'tct_invoices_v3',
  SUPPORT_TICKETS: 'tct_support_tickets_v3',
  BLOG_ARTICLES: 'tct_blog_articles_v3',
  FILES: 'tct_files_v3',
  ABOUT: 'tct_about_content_v3',
  CURRENT_USER: 'tct_current_user_v3',
  THEME: 'tct_theme_v3'
};

function safeGet<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export const companyStorageService = {
  getSettings: (): CompanySettings => {
    const saved = safeGet<Partial<CompanySettings>>(KEYS.SETTINGS, {});
    return { ...initialCompanySettings, ...saved };
  },
  saveSettings: (s: CompanySettings) => safeSet(KEYS.SETTINGS, s),

  getAnnouncement: (): AnnouncementBarConfig => safeGet(KEYS.ANNOUNCEMENT, initialAnnouncementBar),
  saveAnnouncement: (a: AnnouncementBarConfig) => safeSet(KEYS.ANNOUNCEMENT, a),

  getHero: (): HeroConfig => safeGet(KEYS.HERO, initialHeroConfig),
  saveHero: (h: HeroConfig) => safeSet(KEYS.HERO, h),

  getHeroSlides: (): HeroSlide[] => safeGet(KEYS.HERO_SLIDES, initialHeroSlides),
  saveHeroSlides: (hs: HeroSlide[]) => safeSet(KEYS.HERO_SLIDES, hs),

  getMegaMenu: (): MegaMenuCategory[] => safeGet(KEYS.MEGAMENU, initialMegaMenuCategories),
  saveMegaMenu: (m: MegaMenuCategory[]) => safeSet(KEYS.MEGAMENU, m),

  getServices: (): CompanyServiceItem[] => safeGet(KEYS.SERVICES, initialServices),
  saveServices: (s: CompanyServiceItem[]) => safeSet(KEYS.SERVICES, s),

  getCaseStudies: (): CaseStudyItem[] => {
    const saved = safeGet<CaseStudyItem[] | null>(KEYS.CASE_STUDIES, null as any);
    if (saved && Array.isArray(saved) && saved.length > 0 && saved[0].imageUrl) {
      return saved;
    }
    return initialCaseStudies;
  },
  saveCaseStudies: (c: CaseStudyItem[]) => safeSet(KEYS.CASE_STUDIES, c),

  getVerifications: (): VerificationRecord[] => safeGet(KEYS.VERIFICATIONS, initialVerificationRecords),
  saveVerifications: (v: VerificationRecord[]) => safeSet(KEYS.VERIFICATIONS, v),

  getTestimonials: (): TestimonialItem[] => safeGet(KEYS.TESTIMONIALS, initialTestimonials),
  saveTestimonials: (t: TestimonialItem[]) => safeSet(KEYS.TESTIMONIALS, t),

  getTechStack: (): TechStackItem[] => safeGet(KEYS.TECH_STACK, initialTechStack),
  saveTechStack: (ts: TechStackItem[]) => safeSet(KEYS.TECH_STACK, ts),

  getLeads: (): LeadItem[] => safeGet(KEYS.LEADS, initialLeads),
  saveLeads: (l: LeadItem[]) => safeSet(KEYS.LEADS, l),

  getUsers: (): UserProfile[] => safeGet(KEYS.USERS, initialUsers),
  saveUsers: (u: UserProfile[]) => safeSet(KEYS.USERS, u),

  getInvitations: (): InvitationRecord[] => safeGet(KEYS.INVITATIONS, initialInvitations),
  saveInvitations: (inv: InvitationRecord[]) => safeSet(KEYS.INVITATIONS, inv),

  getAuditLogs: (): AuditLogItem[] => safeGet(KEYS.AUDIT_LOGS, initialAuditLogs),
  saveAuditLogs: (logs: AuditLogItem[]) => safeSet(KEYS.AUDIT_LOGS, logs),

  getClients: (): ClientAccount[] => safeGet(KEYS.CLIENTS, initialClients),
  saveClients: (c: ClientAccount[]) => safeSet(KEYS.CLIENTS, c),

  getProjects: (): ProjectItem[] => safeGet(KEYS.PROJECTS, initialProjects),
  saveProjects: (p: ProjectItem[]) => safeSet(KEYS.PROJECTS, p),

  getTasks: (): TaskItem[] => safeGet(KEYS.TASKS, initialTasks),
  saveTasks: (t: TaskItem[]) => safeSet(KEYS.TASKS, t),

  getNotifications: (): NotificationItem[] => safeGet(KEYS.NOTIFICATIONS, initialNotifications),
  saveNotifications: (n: NotificationItem[]) => safeSet(KEYS.NOTIFICATIONS, n),

  getInvoices: (): BillingInvoice[] => safeGet(KEYS.INVOICES, initialInvoices),
  saveInvoices: (i: BillingInvoice[]) => safeSet(KEYS.INVOICES, i),

  getSupportTickets: (): SupportTicket[] => safeGet(KEYS.SUPPORT_TICKETS, initialSupportTickets),
  saveSupportTickets: (st: SupportTicket[]) => safeSet(KEYS.SUPPORT_TICKETS, st),

  getBlogArticles: (): BlogArticle[] => safeGet(KEYS.BLOG_ARTICLES, initialBlogArticles),
  saveBlogArticles: (b: BlogArticle[]) => safeSet(KEYS.BLOG_ARTICLES, b),

  getFiles: (): FileAsset[] => safeGet(KEYS.FILES, initialFiles),
  saveFiles: (f: FileAsset[]) => safeSet(KEYS.FILES, f),

  getAboutContent: (): AboutContentConfig => {
    const raw = safeGet<AboutContentConfig>(KEYS.ABOUT, initialAboutContent);
    return {
      ...initialAboutContent,
      ...raw,
      offices: {
        ...initialAboutContent.offices,
        ...(raw?.offices || {})
      }
    };
  },
  saveAboutContent: (a: AboutContentConfig) => safeSet(KEYS.ABOUT, a),

  getCurrentUser: (): UserProfile | null => safeGet<UserProfile | null>(KEYS.CURRENT_USER, null),
  saveCurrentUser: (user: UserProfile | null) => safeSet(KEYS.CURRENT_USER, user),

  getTheme: (): 'light' | 'dark' => safeGet(KEYS.THEME, 'light'),
  saveTheme: (t: 'light' | 'dark') => safeSet(KEYS.THEME, t),

  clearAll: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  }
};

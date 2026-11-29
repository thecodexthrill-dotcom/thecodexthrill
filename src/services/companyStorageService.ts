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
  THEME: 'tct_theme_v3'
};

const LEGACY_AUTH_KEYS = [
  'tct_current_user_v3',
  'tct_users_v3',
  'tct_invitations_v3',
  'tct_leads_v3',
  'tct_audit_logs_v3',
  'tct_clients_v3',
  'tct_projects_v3',
  'tct_tasks_v3',
  'tct_notifications_v3',
  'tct_invoices_v3',
  'tct_support_tickets_v3',
  'tct_blog_articles_v3',
  'tct_files_v3',
];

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

  getLeads: (): LeadItem[] => initialLeads,
  saveLeads: (_l: LeadItem[]) => {},

  getAuditLogs: (): AuditLogItem[] => initialAuditLogs,
  saveAuditLogs: (_logs: AuditLogItem[]) => {},

  getClients: (): ClientAccount[] => initialClients,
  saveClients: (_c: ClientAccount[]) => {},

  getProjects: (): ProjectItem[] => initialProjects,
  saveProjects: (_p: ProjectItem[]) => {},

  getTasks: (): TaskItem[] => initialTasks,
  saveTasks: (_t: TaskItem[]) => {},

  getNotifications: (): NotificationItem[] => initialNotifications,
  saveNotifications: (_n: NotificationItem[]) => {},

  getInvoices: (): BillingInvoice[] => initialInvoices,
  saveInvoices: (_i: BillingInvoice[]) => {},

  getSupportTickets: (): SupportTicket[] => initialSupportTickets,
  saveSupportTickets: (_st: SupportTicket[]) => {},

  getBlogArticles: (): BlogArticle[] => initialBlogArticles,
  saveBlogArticles: (_b: BlogArticle[]) => {},

  getFiles: (): FileAsset[] => initialFiles,
  saveFiles: (_f: FileAsset[]) => {},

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

  clearLegacyAuthStorage: () => {
    try {
      for (const k of LEGACY_AUTH_KEYS) {
        localStorage.removeItem(k);
      }
    } catch {
      // ignore storage errors
    }
  },

  getTheme: (): 'light' | 'dark' => safeGet(KEYS.THEME, 'light'),
  saveTheme: (t: 'light' | 'dark') => safeSet(KEYS.THEME, t),

  clearAll: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    LEGACY_AUTH_KEYS.forEach((k) => localStorage.removeItem(k));
  }
};

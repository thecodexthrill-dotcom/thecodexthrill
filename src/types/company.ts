export type NavigationTab = 
  | 'home' 
  | 'services' 
  | 'portfolio' 
  | 'estimator' 
  | 'verify' 
  | 'about' 
  | 'contact' 
  | 'admin'
  | 'portal'
  | 'login'
  | 'invite'
  | 'mfa';

export type AdminTab = 
  | 'overview'
  | 'dashboard' // backwards compatibility alias for overview
  | 'leads'
  | 'clients'
  | 'projects'
  | 'tasks'
  | 'team'
  | 'roles'
  | 'users' // backwards compatibility alias for roles
  | 'content'
  | 'hero' // alias for content
  | 'blog'
  | 'portfolio'
  | 'support'
  | 'files'
  | 'billing'
  | 'analytics'
  | 'notifications'
  | 'settings'
  | 'audit'
  | 'database'
  | 'megamenu'
  | 'services'
  | 'verify';

export interface ClientAccount {
  id: string;
  name: string;
  contactName: string;
  contactEmail: string;
  status: 'Verified' | 'Active' | 'Onboarding';
  activeProjectsCount: number;
  totalBilled: string;
  joinedDate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  clientOrg: string;
  clientEmail: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PLANNING';
  progress: number;
  targetDate: string;
  techStack: string[];
  budget: string;
}

export interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'DONE' | 'IN_PROGRESS' | 'TODO';
  project: string;
  dueDate: string;
}

export interface NotificationItem {
  id: string;
  type: 'SYSTEM' | 'PROJECT' | 'BILLING' | 'SUPPORT' | 'SECURITY';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  actionTab?: AdminTab;
}

export interface BillingInvoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
  service: string;
}

export interface SupportTicket {
  id: string;
  ticketCode: string;
  clientOrg: string;
  clientEmail: string;
  subject: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'P1 - Critical' | 'P2 - High' | 'P3 - Standard';
  createdAt: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  published: boolean;
}

export interface FileAsset {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  sha256: string;
}

export type UserRole = 
  | 'Super Admin'
  | 'Platform Admin'
  | 'Developer'
  | 'Support Staff'
  | 'Organization Owner'
  | 'Organization Admin'
  | 'Project Manager'
  | 'Client Member'
  | 'Customer'
  | 'Visitor'
  | 'No platform role';

export type MfaLevel = 'aal1' | 'aal2';

export interface UserProfile {
  id: string;
  email: string;
  password?: string;
  fullName: string;
  username?: string;
  role: UserRole;
  isSuperAdmin?: boolean;
  platformRoles?: string[];
  orgRoles?: string[];
  orgId?: string;
  orgName?: string;
  mfaRequired: boolean;
  mfaVerified: boolean;
  mfaLevel: MfaLevel;
  hasVerifiedTotp?: boolean;
  avatarUrl?: string;
  createdAt: string;
  createdFormatted?: string;
  lastLogin?: string;
  accountType?: 'Verified Account' | 'Test Artifact' | 'Pending Verification' | 'Unassigned Account';
  rolesAndOrganizations?: string;
  accessState?: 'Protected Owner' | 'Active Access' | 'Pending Verification' | 'Revoked' | 'No Workspace Role';
  mfaStatus?: 'Verified TOTP (1)' | 'Unverified Factor' | 'No Factor Enrolled' | 'Unavailable';
  sessionStatus?: 'Session: AAL2 Verified' | 'Standard';
  emailConfirmed?: boolean;
  inviteStatus?: string;
  hasOrgRecords?: boolean;
  canRevokeAccess?: boolean;
  canRestoreAccess?: boolean;
  canPermanentlyDelete?: boolean;
  permanentDeleteBlockReason?: string | null;
  revoked?: boolean;
}

export interface InvitationRecord {
  id: string;
  token: string;
  email: string;
  role: UserRole;
  invitedBy: string;
  createdAt: string;
  expiresAt: string;
  status: 'pending' | 'accepted' | 'expired' | 'revoked';
}

export interface AuditLogItem {
  id: string;
  action: string;
  actorEmail: string;
  actorRole: UserRole;
  timestamp: string;
  ipAddress: string;
  details: string;
}

export interface AnnouncementBarConfig {
  enabled: boolean;
  badge: string;
  text: string;
  linkText: string;
  linkTab: NavigationTab;
}

export interface MegaMenuItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  tab: NavigationTab;
  category: 'services' | 'solutions' | 'delivery' | 'governance';
}

export interface MegaMenuCategory {
  id: 'services' | 'solutions' | 'delivery' | 'governance';
  label: string;
  description: string;
  featuredCard?: {
    title: string;
    desc: string;
    tag: string;
    actionText: string;
    actionTab: NavigationTab;
  };
  items: MegaMenuItem[];
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  status: 'published' | 'draft' | 'archived';
  order: number;
  mediaUrl: string;
}

export interface HeroConfig {
  badgeText: string;
  mainTitleStart: string;
  highlightedWord: string;
  mainTitleEnd: string;
  subTitle: string;
  primaryTitle?: string;
  leadParagraph?: string;
  primaryCtaLabel?: string;
  primaryCtaUrl?: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  primaryCtaText: string;
  primaryCtaTab: NavigationTab;
  secondaryCtaText: string;
  secondaryCtaTab: NavigationTab;
  stats: Array<{
    id: string;
    label: string;
    value: string;
    suffix: string;
  }>;
}

export interface CompanyServiceItem {
  id: string;
  title: string;
  slug: string;
  icon: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  techStack: string[];
  startingPrice: string;
  turnaroundTime: string;
  isPopular?: boolean;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  projectType: 'Web Platform' | 'Mobile App' | 'SaaS Platform' | 'AI Agent System' | 'E-Commerce';
  imageUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  completionYear?: string;
  summary: string;
  impactMetric1: string;
  impactLabel1: string;
  impactMetric2: string;
  impactLabel2: string;
  techStack: string[];
  challenge: string;
  solution: string;
  isFeatured: boolean;
}

export interface VerificationRecord {
  id: string;
  verificationCode: string; // e.g. TCT-PRJ-2026-9042
  recipientName: string;
  projectTitle: string;
  type: 'Project Delivery Sign-off' | 'Architecture Audit' | 'Cryptographic Release' | 'SLA Warranty';
  issueDate: string;
  validUntil: string;
  status: 'Valid' | 'Revoked' | 'Expired';
  architectureStack: string[];
  deliverables: string[];
  gitCommitHash: string;
  leadArchitect: string;
  issuer: string;
  cryptographicHash: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  avatar: string;
  projectType: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'AI / Agents' | 'Cloud & DevOps' | 'Database';
  icon: string;
  level: string;
  featuredInHero: boolean;
}

export interface LeadItem {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  company: string;
  serviceInterested: string;
  budgetRange: string;
  timeline: string;
  message: string;
  status: 'New' | 'Contacted' | 'Proposal Sent' | 'Won' | 'Archived';
  submittedAt: string;
  emailDispatched?: boolean;
  notifiedRecipients?: string[];
}

export interface CompanySettings {
  companyName: string;
  brandWordmark: string;
  tagline: string;
  phone: string;
  email: string;
  securityEmail: string;
  supportEmail?: string;
  mathuraEmail?: string;
  mathuraPhone?: string;
  canonicalOrigin: string;
  address: string;
  agraAddress?: string;
  mathuraAddress?: string;
  workingHours?: string;
  mathuraWorkingHours?: string;
  responseTimeNotice?: string;
  superAdminEmail: string;
  ratingScore: string;
  totalReviews: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  email: string;
  badge: string;
  bio: string;
}

export interface EngineeringPillar {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface ComplianceItem {
  id: string;
  name: string;
  status: string;
  detail: string;
}

export interface OfficeHubConfig {
  sectionBadge?: string;
  sectionTitle?: string;
  sectionDesc?: string;
  // Agra Global Head Office
  agraBadge?: string;
  agraTitle?: string;
  agraSubtitle?: string;
  agraDesc?: string;
  agraAddress?: string;
  agraPhone?: string;
  agraEmail?: string;
  agraHours?: string;
  agraTags?: string[];
  // Mathura Regional Branch & AI Lab
  mathuraBadge?: string;
  mathuraTitle?: string;
  mathuraSubtitle?: string;
  mathuraDesc?: string;
  mathuraAddress?: string;
  mathuraPhone?: string;
  mathuraEmail?: string;
  mathuraHours?: string;
  mathuraTags?: string[];
}

export interface WorkspaceTelemetry {
  dbLatencyMs: number;
  measuredAt: string;
  activeClientsCount: number;
  activeProjectsCount: number;
  avgProjectProgress: number;
  taskCompletionRate: number;
  totalRevenueCollected: number;
  pendingRevenue: number;
  supportSlaPct: number | null;
  avgTicketResolutionHours: number | null;
  criticalOpenTicketsCount: number;
  publishedBlogCount: number;
  publishedPortfolioCount: number;
  publishedServicesCount: number;
  totalFilesCount: number;
  totalAuditEventsCount: number;
  superAdminEmail: string;
}

export interface AboutHighlightItem {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface AboutMilestoneItem {
  id: string;
  year: string;
  badge: string;
  title: string;
  desc: string;
}

export interface AboutNdaItem {
  id: string;
  title: string;
  desc: string;
}

export interface AboutContentConfig {
  badge: string;
  headline: string;
  subheadline: string;
  missionStatement: string;
  offices?: OfficeHubConfig;
  highlightsBadge?: string;
  highlightsTitle?: string;
  highlights?: AboutHighlightItem[];
  pillars: EngineeringPillar[];
  milestonesBadge?: string;
  milestonesTitle?: string;
  milestonesDesc?: string;
  milestones?: AboutMilestoneItem[];
  methodologyBadge?: string;
  methodologyTitle?: string;
  methodologyDesc?: string;
  methodology?: AboutHighlightItem[];
  ndaBadge?: string;
  ndaTitle?: string;
  ndaPolicyTag?: string;
  ndaCommitments?: AboutNdaItem[];
  leaders: LeadershipMember[];
  compliance: ComplianceItem[];
}

export interface ProcessStepItem {
  id: string;
  stepNumber: string;
  phaseName: string;
  name: string;
  duration: string;
  iconName: string;
  summary: string;
  deliverables: string[];
  qualityGate: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  order: number;
}

export interface IndustryItem {
  id: string;
  slug: string;
  title: string;
  accent: string;
  iconName: string;
  challenge: string;
  solution: string;
  complianceTags: string[];
  metrics: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  order: number;
}

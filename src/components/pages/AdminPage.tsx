"use client";

import React, { useState, useEffect } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  AdminTab, 
  UserRole, 
  LeadItem, 
  UserProfile, 
  AuditLogItem,
  ClientAccount,
  ProjectItem,
  TaskItem,
  NotificationItem,
  BillingInvoice,
  SupportTicket,
  BlogArticle,
  FileAsset,
  CompanyServiceItem,
  CaseStudyItem,
  MegaMenuItem,
  MegaMenuCategory,
  AboutContentConfig,
  LeadershipMember,
  EngineeringPillar,
  ComplianceItem,
  TestimonialItem,
  TechStackItem,
  HeroSlide,
  ProcessStepItem,
  FaqItem,
  IndustryItem,
  VerificationRecord
} from '@/types/company';
import { 
  Terminal, 
  LayoutDashboard, 
  Inbox, 
  Building2,
  FolderGit2,
  CheckSquare,
  Users, 
  ShieldCheck, 
  FileText,
  BookOpen,
  Briefcase,
  HelpCircle,
  MessageSquare,
  HardDrive,
  CreditCard,
  BarChart3,
  Bell,
  Settings,
  History, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Download, 
  KeyRound, 
  ExternalLink,
  Mail,
  Database,
  Search,
  Filter,
  RefreshCw,
  Menu,
  X,
  LogOut,
  Sun,
  Moon,
  Globe,
  ChevronRight,
  ArrowUpRight,
  Check,
  Copy,
  Clock,
  Sparkles,
  AlertTriangle,
  Upload,
  Activity,
  Layers,
  FileSpreadsheet,
  Star,
  Code2,
  Cpu,
  Lock,
  Shield,
  Save
} from 'lucide-react';
import { leadEmailService, SUPER_ADMIN_GMAIL, COMPANY_OFFICIAL_GMAIL } from '@/services/leadEmailService';

export const AdminPage: React.FC = () => {
  const {
    currentUser,
    activeAdminTab,
    setActiveAdminTab,
    canAccessAdmin,
    isSuperAdmin,
    setMfaModalOpen,
    settings,
    updateSettings,
    announcement,
    updateAnnouncement,
    hero,
    updateHero,
    updateHeroStat,
    services,
    addService,
    updateService,
    deleteService,
    caseStudies,
    addCaseStudy,
    updateCaseStudy,
    deleteCaseStudy,
    megaMenu,
    updateMegaMenu,
    addMegaMenuItem,
    updateMegaMenuItem,
    deleteMegaMenuItem,
    leads,
    updateLead,
    updateLeadStatus,
    deleteLead,
    submitLead,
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
    invitations,
    createInvitation,
    revokeInvitation,
    resendInvitation,
    auditLogs,
    resetToDefaults,
    setCurrentTab,
    showToast,
    theme,
    toggleTheme,
    logout,
    aboutContent,
    updateAboutContent,
    updateLeadershipMember,
    addLeadershipMember,
    deleteLeadershipMember,
    updatePillar,
    addPillar,
    deletePillar,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    techStack,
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
    verifications,
    addVerification,
    updateVerification,
    deleteVerification,
    heroSlides,
    updateHeroSlide,
    addHeroSlide,
    deleteHeroSlide,
    revokeUserAccess,
    updateUserProfile,
    updateUserPassword,
    workspaceTelemetry,
    refreshAdminWorkspace
  } = useCompany();

  useEffect(() => {
    document.title = 'Admin workspace | TheCodexThrill';
  }, []);

  // Team Directory Filter States (Screenshot 1)
  const [teamSearch, setTeamSearch] = useState('');
  const [teamAccessFilter, setTeamAccessFilter] = useState('All access states');
  const [teamRoleFilter, setTeamRoleFilter] = useState('All roles & scopes');
  const [teamClassFilter, setTeamClassFilter] = useState('All classifications');
  const [teamMfaFilter, setTeamMfaFilter] = useState('All MFA states');
  const [userRoleDrafts, setUserRoleDrafts] = useState<Record<string, UserRole>>({});

  // Slide Modals State (Screenshot 2)
  const [newSlideModalOpen, setNewSlideModalOpen] = useState(false);
  const [slideTitle, setSlideTitle] = useState('');
  const [slideSubtitle, setSlideSubtitle] = useState('');
  const [slideStatus, setSlideStatus] = useState<'published' | 'draft' | 'archived'>('published');
  const [slideOrder, setSlideOrder] = useState<number>(1);
  const [slideMediaUrl, setSlideMediaUrl] = useState('');
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [editSlideModalOpen, setEditSlideModalOpen] = useState(false);

  // Local state
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('All');
  const [notifFilter, setNotifFilter] = useState<'All' | 'Unread' | 'Read'>('All');
  const [notifCategory, setNotifCategory] = useState<string>('All');
  const [searchWorkspace, setSearchWorkspace] = useState('');
  const [contentSubTab, setContentSubTab] = useState<'hero' | 'services' | 'megamenu' | 'about' | 'casestudies' | 'techstack' | 'testimonials' | 'process' | 'industries' | 'faqs' | 'verifications' | 'settings'>('hero');

  // Inline CMS CRUD states for Delivery Process, FAQs & Deliverable Verifications
  const [editingStep, setEditingStep] = useState<ProcessStepItem | null>(null);
  const [newStepOpen, setNewStepOpen] = useState(false);
  const [stepDraft, setStepDraft] = useState({
    stepNumber: '07',
    phaseName: 'Stage 07 · Scale',
    name: '',
    duration: 'Ongoing',
    summary: '',
    deliverablesText: '',
    qualityGate: 'Verified Sign-Off',
    order: 7,
  });

  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [newFaqOpen, setNewFaqOpen] = useState(false);
  const [faqDraft, setFaqDraft] = useState({
    question: '',
    answer: '',
    category: 'Engineering',
    order: 1,
  });

  const [newVerificationOpen, setNewVerificationOpen] = useState(false);
  const [verificationDraft, setVerificationDraft] = useState({
    verificationCode: '',
    recipientName: '',
    projectTitle: '',
    type: 'Project Delivery Sign-off' as VerificationRecord['type'],
    issueDate: '',
    validUntil: '',
    status: 'Valid' as VerificationRecord['status'],
    stackText: 'Next.js, TypeScript, PostgreSQL RLS',
    deliverablesText: 'Full repository handover, Automated QA sign-off',
    gitCommitHash: '',
    leadArchitect: 'TheCodexThrill Engineering Board',
  });

  // Modals state
  const [newLeadModalOpen, setNewLeadModalOpen] = useState(false);
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadEmail, setNewLeadEmail] = useState('');
  const [newLeadPhone, setNewLeadPhone] = useState('');
  const [newLeadCompany, setNewLeadCompany] = useState('');
  const [newLeadService, setNewLeadService] = useState('Custom Architecture / Advisory');
  const [newLeadBudget, setNewLeadBudget] = useState('$25,000 – $50,000');
  const [newLeadTimeline, setNewLeadTimeline] = useState('Within 4 Weeks');
  const [newLeadMessage, setNewLeadMessage] = useState('');

  // Industry / Sector CMS state
  const [editingIndustry, setEditingIndustry] = useState<IndustryItem | null>(null);
  const [newIndustryOpen, setNewIndustryOpen] = useState(false);
  const [industryDraft, setIndustryDraft] = useState({
    title: '',
    accent: 'Enterprise Ready',
    iconName: 'CreditCard',
    challenge: '',
    solution: '',
    tagsText: 'PostgreSQL RLS, Zero-Trust, Cloud Scale',
    metrics: '99.99% Uptime',
    order: 5,
  });

  // Client Modal
  const [newClientModalOpen, setNewClientModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientContract, setClientContract] = useState('$10,000');

  // Project Modal
  const [newProjModalOpen, setNewProjModalOpen] = useState(false);
  const [projName, setProjName] = useState('');
  const [projOrg, setProjOrg] = useState('');
  const [projEmail, setProjEmail] = useState('');
  const [projBudget, setProjBudget] = useState('$15,000');
  const [projTargetDate, setProjTargetDate] = useState('12/15/2026');

  // Task Modal
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [newTaskModalOpen, setNewTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskItem['priority']>('HIGH');
  const [taskProject, setTaskProject] = useState('');

  // Support Ticket Modal
  const [newTicketModalOpen, setNewTicketModalOpen] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketOrg, setTicketOrg] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketPriority, setTicketPriority] = useState<SupportTicket['priority']>('P2 - High');

  // Blog Modal
  const [newBlogModalOpen, setNewBlogModalOpen] = useState(false);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('System Architecture');
  const [blogAuthor, setBlogAuthor] = useState('Priyanshu Gautam');

  // Service Modal
  const [newServiceModalOpen, setNewServiceModalOpen] = useState(false);
  const [serviceTitle, setServiceTitle] = useState('');
  const [serviceCategory, setServiceCategory] = useState('Cloud & Microservices');
  const [servicePrice, setServicePrice] = useState('$5,000');
  const [serviceDesc, setServiceDesc] = useState('');

  // File Modal
  const [newFileModalOpen, setNewFileModalOpen] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('250 KB');

  // Editing states for Super Admin CMS & Management
  const [editingLead, setEditingLead] = useState<LeadItem | null>(null);
  const [editLeadModalOpen, setEditLeadModalOpen] = useState(false);

  const [editingClient, setEditingClient] = useState<ClientAccount | null>(null);
  const [editClientModalOpen, setEditClientModalOpen] = useState(false);

  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [editProjectModalOpen, setEditProjectModalOpen] = useState(false);

  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [editTaskModalOpen, setEditTaskModalOpen] = useState(false);

  const [editingTicket, setEditingTicket] = useState<SupportTicket | null>(null);
  const [editTicketModalOpen, setEditTicketModalOpen] = useState(false);

  const [editingInvoice, setEditingInvoice] = useState<BillingInvoice | null>(null);
  const [editInvoiceModalOpen, setEditInvoiceModalOpen] = useState(false);
  const [newInvoiceModalOpen, setNewInvoiceModalOpen] = useState(false);
  const [invoiceClientName, setInvoiceClientName] = useState('');
  const [invoiceAmount, setInvoiceAmount] = useState(5000);
  const [invoiceService, setInvoiceService] = useState('Enterprise Web Platform Sprint');

  const [editingBlog, setEditingBlog] = useState<BlogArticle | null>(null);
  const [editBlogModalOpen, setEditBlogModalOpen] = useState(false);

  const [editingService, setEditingService] = useState<CompanyServiceItem | null>(null);
  const [editServiceModalOpen, setEditServiceModalOpen] = useState(false);

  const [editingCaseStudy, setEditingCaseStudy] = useState<CaseStudyItem | null>(null);
  const [editCaseStudyModalOpen, setEditCaseStudyModalOpen] = useState(false);
  const [newCaseStudyModalOpen, setNewCaseStudyModalOpen] = useState(false);
  const [csTitle, setCsTitle] = useState('');
  const [csClient, setCsClient] = useState('');
  const [csIndustry, setCsIndustry] = useState('Fintech & Banking');
  const [csSummary, setCsSummary] = useState('');
  const [csMetric1, setCsMetric1] = useState('99.99%');
  const [csLabel1, setCsLabel1] = useState('SLA Uptime');
  const [csImageUrl, setCsImageUrl] = useState('');
  const [csLiveUrl, setCsLiveUrl] = useState('');
  const [csProjectType, setCsProjectType] = useState<'Web Platform' | 'Mobile App' | 'SaaS Platform' | 'AI Agent System' | 'E-Commerce'>('Web Platform');
  const [csTechStack, setCsTechStack] = useState('Next.js 15, TypeScript, PostgreSQL, Docker');

  const [editingMenuItem, setEditingMenuItem] = useState<MegaMenuItem | null>(null);
  const [editMenuItemModalOpen, setEditMenuItemModalOpen] = useState(false);
  const [newMenuItemModalOpen, setNewMenuItemModalOpen] = useState(false);
  const [menuCatId, setMenuCatId] = useState<MegaMenuCategory['id']>('services');
  const [menuItemTitle, setMenuItemTitle] = useState('');
  const [menuItemDesc, setMenuItemDesc] = useState('');
  const [menuItemBadge, setMenuItemBadge] = useState('New');

  const [editingPillar, setEditingPillar] = useState<EngineeringPillar | null>(null);
  const [editPillarModalOpen, setEditPillarModalOpen] = useState(false);
  const [newPillarModalOpen, setNewPillarModalOpen] = useState(false);
  const [pillarTitle, setPillarTitle] = useState('');
  const [pillarDesc, setPillarDesc] = useState('');
  const [pillarIcon, setPillarIcon] = useState('ShieldCheck');

  const [editingLeader, setEditingLeader] = useState<LeadershipMember | null>(null);
  const [editLeaderModalOpen, setEditLeaderModalOpen] = useState(false);
  const [newLeaderModalOpen, setNewLeaderModalOpen] = useState(false);
  const [leaderName, setLeaderName] = useState('');
  const [leaderRole, setLeaderRole] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [leaderBio, setLeaderBio] = useState('');

  const [editingTech, setEditingTech] = useState<TechStackItem | null>(null);
  const [editTechModalOpen, setEditTechModalOpen] = useState(false);
  const [newTechModalOpen, setNewTechModalOpen] = useState(false);
  const [techName, setTechName] = useState('');
  const [techCategory, setTechCategory] = useState<TechStackItem['category']>('Frontend');
  const [techLevel, setTechLevel] = useState('Core Production');

  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [editTestimonialModalOpen, setEditTestimonialModalOpen] = useState(false);
  const [newTestimonialModalOpen, setNewTestimonialModalOpen] = useState(false);
  const [testClientName, setTestClientName] = useState('');
  const [testCompany, setTestCompany] = useState('');
  const [testReview, setTestReview] = useState('');
  const [testRating, setTestRating] = useState(5);

  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [editUserModalOpen, setEditUserModalOpen] = useState(false);
  const [editUserFullName, setEditUserFullName] = useState('');
  const [editUserRoleDraft, setEditUserRoleDraft] = useState<UserRole>('No platform role');
  const [newUserModalOpen, setNewUserModalOpen] = useState(false);
  const [newUserFullName, setNewUserFullName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('Developer');

  // Change Password in Settings State
  const [settingsNewPassword, setSettingsNewPassword] = useState('');
  const [settingsConfirmPassword, setSettingsConfirmPassword] = useState('');
  const [settingsPasswordLoading, setSettingsPasswordLoading] = useState(false);
  const [settingsPasswordMsg, setSettingsPasswordMsg] = useState('');

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsPasswordMsg('');
    if (settingsNewPassword.length < 8) {
      setSettingsPasswordMsg('Password must be at least 8 characters long.');
      return;
    }
    if (settingsNewPassword !== settingsConfirmPassword) {
      setSettingsPasswordMsg('Passwords do not match.');
      return;
    }
    setSettingsPasswordLoading(true);
    try {
      const res = await updateUserPassword(settingsNewPassword);
      if (res.success) {
        setSettingsNewPassword('');
        setSettingsConfirmPassword('');
        setSettingsPasswordMsg('Password updated successfully in Supabase.');
        showToast('Account password updated successfully.');
      } else {
        setSettingsPasswordMsg(res.error || 'Failed to update password.');
      }
    } catch (err: any) {
      setSettingsPasswordMsg(err?.message || 'Failed to update password.');
    } finally {
      setSettingsPasswordLoading(false);
    }
  };

  // New Invite state
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('Developer');

  // Persistence health test state
  const [dbTestResult, setDbTestResult] = useState<{
    tested: boolean;
    latencyMs: number;
    success: boolean;
    timestamp: string;
    totalKeys: number;
    totalBytes: number;
  } | null>(null);

  const runDbLatencyTest = async () => {
    if (typeof window === 'undefined') return;
    const start = performance.now();
    try {
      const res = await fetch('/api/admin/workspace?ping=1', { cache: 'no-store' });
      const json = await res.json().catch(() => ({}));
      const end = performance.now();
      const totalRecords =
        leads.length +
        clients.length +
        projects.length +
        tasks.length +
        invoices.length +
        supportTickets.length +
        blogArticles.length +
        caseStudies.length +
        services.length +
        files.length +
        auditLogs.length;
      const snapshotJson = JSON.stringify({
        leads,
        clients,
        projects,
        tasks,
        invoices,
        supportTickets,
        blogArticles,
        caseStudies,
        services,
        files,
        auditLogs,
      });
      setDbTestResult({
        tested: true,
        latencyMs: Number((json?.latencyMs ?? (end - start)).toFixed(2)),
        success: res.ok,
        timestamp: new Date().toLocaleTimeString(),
        totalKeys: totalRecords,
        totalBytes: snapshotJson.length
      });
      if (res.ok) {
        await refreshAdminWorkspace();
        showToast('Live Supabase PostgreSQL ping & workspace sync completed.');
      } else {
        showToast(json?.error || 'Supabase ping returned an authorization error.');
      }
    } catch {
      showToast('Network error while pinging Supabase PostgreSQL.');
    }
  };

  const handleExportBackup = () => {
    if (typeof window === 'undefined') return;
    const backup = {
      exportedAt: new Date().toISOString(),
      source: 'Supabase PostgreSQL',
      telemetry: workspaceTelemetry,
      leads,
      clients,
      projects,
      tasks,
      invoices,
      supportTickets,
      notifications,
      files,
      blogArticles,
      caseStudies,
      services,
      heroSlides,
      techStack,
      settings,
      aboutContent,
      auditLogs,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thecodexthrill-db-export-${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    showToast('Database snapshot exported.');
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadEmail) return;
    submitLead({
      clientName: newLeadName,
      email: newLeadEmail,
      phone: newLeadPhone.trim() || 'Not provided',
      company: newLeadCompany || 'Information Technology',
      serviceInterested: newLeadService,
      budgetRange: newLeadBudget,
      timeline: newLeadTimeline.trim() || 'Within 4 Weeks',
      message: newLeadMessage || 'Lead logged from Super Admin console.'
    });
    setNewLeadModalOpen(false);
    setNewLeadName('');
    setNewLeadEmail('');
    setNewLeadPhone('');
    setNewLeadCompany('');
    setNewLeadTimeline('Within 4 Weeks');
    setNewLeadMessage('');
    showToast('New lead added to sales pipeline.');
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    addClient({
      name: clientName,
      contactName: clientContact || 'Primary Contact',
      contactEmail: clientEmail,
      status: 'Verified',
      activeProjectsCount: 1,
      totalBilled: clientContract
    });
    setNewClientModalOpen(false);
    setClientName('');
    setClientContact('');
    setClientEmail('');
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName || !projOrg) return;
    addProject({
      name: projName,
      clientOrg: projOrg,
      clientEmail: projEmail || 'client@org.com',
      status: 'IN_PROGRESS',
      progress: 10,
      targetDate: projTargetDate,
      techStack: ['Next.js 15', 'TypeScript', 'Supabase Cloud'],
      budget: projBudget
    });
    setNewProjModalOpen(false);
    setProjName('');
    setProjOrg('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;
    addTask({
      title: taskTitle,
      assignee: taskAssignee,
      priority: taskPriority,
      status: 'TODO',
      project: taskProject,
      dueDate: '11/30/2026'
    });
    setNewTaskModalOpen(false);
    setTaskTitle('');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject) return;
    addSupportTicket({
      ticketCode: `TCT-SUP-${Math.floor(100 + Math.random() * 900)}`,
      clientOrg: ticketOrg,
      clientEmail: ticketEmail,
      subject: ticketSubject,
      status: 'Open',
      priority: ticketPriority
    });
    setNewTicketModalOpen(false);
    setTicketSubject('');
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle) return;
    addBlogArticle({
      title: blogTitle,
      category: blogCategory,
      readTime: '6 min read',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      author: blogAuthor,
      published: true
    });
    setNewBlogModalOpen(false);
    setBlogTitle('');
  };

  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceTitle) return;
    addService({
      title: serviceTitle,
      slug: serviceTitle.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      icon: 'Globe',
      category: serviceCategory,
      shortDesc: serviceDesc || 'High-performance engineering capability built to enterprise scale.',
      fullDesc: serviceDesc || 'Engineered by TheCodexThrill senior systems architects with guaranteed SLA.',
      features: ['99.99% Production Uptime', 'Automated CI/CD Pipeline', '6-Month SLA Warranty'],
      techStack: ['Next.js 15', 'TypeScript', 'Docker', 'PostgreSQL'],
      startingPrice: servicePrice,
      turnaroundTime: '2-4 Weeks Sprint'
    });
    setNewServiceModalOpen(false);
    setServiceTitle('');
    setServiceDesc('');
  };

  const handleCreateFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName) return;
    const randomHash = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    addFile({
      name: fileName,
      size: fileSize,
      type: fileName.endsWith('.json') ? 'application/json' : 'application/pdf',
      sha256: randomHash
    });
    setNewFileModalOpen(false);
    setFileName('');
  };

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    const ok = await createInvitation(inviteEmail, inviteRole);
    if (ok) {
      setInviteEmail('');
    }
  };

  const handleCreateSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideTitle) return;
    addHeroSlide({
      title: slideTitle,
      subtitle: slideSubtitle,
      order: Number(slideOrder) || (heroSlides.length + 1),
      status: slideStatus,
      mediaUrl: slideMediaUrl || '/brand/thecodexthrill-banner.jpg'
    });
    setNewSlideModalOpen(false);
    setSlideTitle('');
    setSlideSubtitle('');
    setSlideMediaUrl('');
    showToast('Hero slide created successfully.');
  };

  const handleUpdateSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;
    updateHeroSlide(editingSlide.id, {
      title: editingSlide.title,
      subtitle: editingSlide.subtitle,
      order: Number(editingSlide.order) || 1,
      status: editingSlide.status,
      mediaUrl: editingSlide.mediaUrl
    });
    setEditSlideModalOpen(false);
    setEditingSlide(null);
    showToast('Hero slide updated successfully.');
  };

  // Filtered Leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch = 
      l.clientName.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.company.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.email.toLowerCase().includes(leadSearch.toLowerCase());
    const matchesFilter = leadStatusFilter === 'All' || l.status === leadStatusFilter;
    return matchesSearch && matchesFilter;
  });

  // Notifications filtering
  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifs = notifications.filter((n) => {
    if (notifFilter === 'Unread' && n.isRead) return false;
    if (notifFilter === 'Read' && !n.isRead) return false;
    if (notifCategory !== 'All' && n.type !== notifCategory.toUpperCase()) return false;
    return true;
  });

  // Dynamic metrics calculation
  const totalBilledCollected = invoices
    .filter(i => i.status === 'Paid')
    .reduce((sum, i) => sum + i.amount, 0);
  const pendingInvoicesTotal = invoices
    .filter(i => i.status !== 'Paid')
    .reduce((sum, i) => sum + i.amount, 0);
  const activeProjectsCount = projects.filter(p => p.status === 'IN_PROGRESS').length;
  const avgProjectProgress = projects.length
    ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
    : 0;
  const completedTasksCount = tasks.filter(t => t.status === 'DONE').length;
  const taskCompletionRate = tasks.length
    ? Math.round((completedTasksCount / tasks.length) * 100)
    : 0;
  const supportResolvedCount = supportTickets.filter(t => t.status === 'Resolved').length;
  const supportResolvedPct = supportTickets.length
    ? Math.round((supportResolvedCount / supportTickets.length) * 1000) / 10
    : null;
  const criticalP1OpenCount = supportTickets.filter(
    t => t.priority === 'P1 - Critical' && t.status !== 'Resolved'
  ).length;
  const newLeadsCount = leads.filter(l => l.status === 'New').length;
  const qualifiedLeadsCount = leads.filter(l => l.status === 'Proposal Sent' || l.status === 'Contacted').length;
  const wonLeadsCount = leads.filter(l => l.status === 'Won').length;

  const PLATFORM_MENU = [
    { id: 'overview' as AdminTab, label: 'Overview', icon: LayoutDashboard },
    { id: 'leads' as AdminTab, label: 'Leads', icon: Inbox, count: leads.length },
    { id: 'clients' as AdminTab, label: 'Clients', icon: Building2, count: clients.length },
    { id: 'projects' as AdminTab, label: 'Projects', icon: FolderGit2, count: projects.length },
    { id: 'tasks' as AdminTab, label: 'Tasks', icon: CheckSquare, count: tasks.filter(t => t.status !== 'DONE').length },
    { id: 'team' as AdminTab, label: 'Team', icon: Users, count: users.length },
    { id: 'roles' as AdminTab, label: 'Roles & access', icon: ShieldCheck },
    { id: 'content' as AdminTab, label: 'Content (CMS)', icon: FileText },
    { id: 'blog' as AdminTab, label: 'Blog', icon: BookOpen, count: blogArticles.length },
    { id: 'portfolio' as AdminTab, label: 'Portfolio', icon: Briefcase, count: caseStudies.length },
    { id: 'support' as AdminTab, label: 'Support', icon: HelpCircle, count: supportTickets.filter(s => s.status === 'Open').length },
    { id: 'files' as AdminTab, label: 'Files', icon: HardDrive, count: files.length },
    { id: 'billing' as AdminTab, label: 'Billing', icon: CreditCard },
    { id: 'analytics' as AdminTab, label: 'Analytics', icon: BarChart3 },
    { id: 'notifications' as AdminTab, label: 'Notifications', icon: Bell, count: unreadNotifsCount },
    { id: 'settings' as AdminTab, label: 'Settings', icon: Settings },
    { id: 'audit' as AdminTab, label: 'Audit log', icon: History }
  ];

  const currentActiveTab: AdminTab = 
    activeAdminTab === 'dashboard' ? 'overview' :
    activeAdminTab === 'users' ? 'roles' :
    activeAdminTab === 'hero' ? 'content' :
    activeAdminTab;

  return (
    <div className="min-h-screen bg-[#f6f4ee] dark:bg-[#080909] text-[#171714] dark:text-[#f5f4f0] flex flex-col font-sans transition-colors duration-150">
      
      {/* Top Application Bar */}
      <header className="sticky top-0 z-40 bg-[#f6f4ee]/95 dark:bg-[#0d0f12]/95 backdrop-blur-md border-b border-[#e5e2d8] dark:border-[#22262a] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        
        {/* Left: Mobile Sidebar Toggle + Brand Monogram + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden p-1.5 rounded-lg text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#ece8de] dark:hover:bg-[#1a1f23] transition-colors"
            title="Toggle Admin Menu"
            aria-label="Toggle Admin Navigation Menu"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div className="w-8 h-8 rounded-lg bg-[#dfb15b] text-[#171714] font-black font-mono flex flex-col items-center justify-center shadow-sm leading-none pt-0.5 select-none">
            <span className="text-[13px] font-black tracking-tight leading-none">T</span>
            <span className="text-[8px] font-extrabold tracking-tight leading-none">C</span>
          </div>
          <span className="font-bold text-sm tracking-tight text-[#171714] dark:text-[#f5f4f0] hidden sm:inline">
            TheCodexThrill
          </span>
        </div>

        {/* Center: Search Workspace Input */}
        <div className="flex-1 max-w-md mx-2 sm:mx-8">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8c897f] dark:text-[#8e908f]" />
            <input
              type="text"
              value={searchWorkspace}
              onChange={(e) => setSearchWorkspace(e.target.value)}
              placeholder="Search workspace..."
              className="w-full pl-9 pr-3 py-1.5 bg-[#ece8de] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] placeholder-[#8c897f] dark:placeholder-[#6e7275] focus:outline-none focus:border-[#dfb15b] transition-colors"
            />
          </div>
        </div>

        {/* Right: Actions, Theme, Notifications, User */}
        <div className="flex items-center gap-2.5 shrink-0">
          
          {/* Quick Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-1.5 rounded-lg text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#ece8de] dark:hover:bg-[#1a1f23] transition-colors"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => setActiveAdminTab('notifications')}
            className="relative p-1.5 rounded-lg text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#ece8de] dark:hover:bg-[#1a1f23] transition-colors"
          >
            <Bell size={17} />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#c59836] text-[#171714] text-[10px] font-bold flex items-center justify-center font-mono">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {/* Super Admin Status Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border font-semibold">
            {isSuperAdmin ? (
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30 px-2.5 py-1 rounded-full font-bold">
                <ShieldCheck size={13} className="text-emerald-500 stroke-[2.5]" />
                Super Admin Exclusivity: Active
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setCurrentTab('login')}
                className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 px-2.5 py-1 rounded-full transition-colors font-medium cursor-pointer"
                title="Click to sign in with your Super Admin credentials"
              >
                <Lock size={12} className="text-amber-500" />
                <span>Read-Only • Sign in as Super Admin</span>
              </button>
            )}
          </div>

          {/* User Profile Pill */}
          <div 
            onClick={() => { if (!isSuperAdmin) setCurrentTab('login'); }}
            className={`flex items-center gap-2 pl-2 border-l border-[#e5e2d8] dark:border-[#22262a] ${!isSuperAdmin ? 'cursor-pointer hover:opacity-85' : ''}`}
            title={!isSuperAdmin ? 'Click to sign in' : `Logged in as ${currentUser?.email}`}
          >
            <div className="w-7 h-7 rounded-full bg-[#171714] dark:bg-[#dfb15b] text-[#dfb15b] dark:text-[#171714] font-bold text-xs flex items-center justify-center font-mono">
              {(currentUser?.fullName || (currentUser ? 'User' : 'G')).substring(0, 1).toUpperCase()}
            </div>
            <div className="text-left hidden md:block">
              <span className="text-xs font-semibold text-[#171714] dark:text-[#f5f4f0] block leading-tight truncate max-w-[170px]">
                {currentUser?.email || 'Guest / Not Signed In'}
              </span>
              <span className="text-[10px] text-[#8c897f] dark:text-[#8e908f] block leading-none font-mono font-bold">
                {currentUser?.role || 'Guest'}
              </span>
            </div>
          </div>

        </div>

      </header>

      {/* Main Layout Container (Sidebar + Content) */}
      <div className="flex-1 flex min-w-0">
        
        {/* Left Sidebar Navigation - Desktop */}
        <aside className="hidden md:flex w-56 shrink-0 md:sticky md:top-[53px] md:h-[calc(100dvh-53px)] bg-[#f6f4ee] dark:bg-[#0d0f12] border-r border-[#e5e2d8] dark:border-[#22262a] flex-col justify-between p-3 overflow-y-auto">
          
          <div className="space-y-4">
            
            {/* Platform Section Label */}
            <div className="px-3 pt-2">
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#8c897f] dark:text-[#6e7275] font-semibold">
                PLATFORM
              </span>
            </div>

            {/* Menu Links */}
            <nav className="space-y-0.5">
              {PLATFORM_MENU.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentActiveTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveAdminTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#ebe7de] dark:bg-[#1a1f23] text-[#171714] dark:text-[#f5f4f0] font-bold border-l-2 border-[#c59836] shadow-sm'
                        : 'text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#efece3] dark:hover:bg-[#14171a]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconComponent size={15} className={isActive ? 'text-[#c59836]' : 'text-[#8c897f] dark:text-[#6e7275]'} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.count !== undefined && item.count > 0 && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                        isActive
                          ? 'bg-[#c59836] text-[#171714]'
                          : 'bg-[#e5e2d8] dark:bg-[#22262a] text-[#5e5d56] dark:text-[#8e908f]'
                      }`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

          </div>

          {/* Sidebar Footer Actions */}
          <div className="pt-4 border-t border-[#e5e2d8] dark:border-[#22262a] space-y-1.5">
            <button
              onClick={() => setCurrentTab('home')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#ece8de] dark:bg-[#15181a] hover:bg-[#e2ded2] dark:hover:bg-[#1a1f23] text-xs font-mono text-[#171714] dark:text-[#dfb15b] transition-all"
            >
              <span>View Public Website</span>
              <ArrowUpRight size={13} />
            </button>

            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono text-[#8c897f] dark:text-[#8e908f] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>

        </aside>

        {/* Mobile Navigation Drawer for Admin Panel */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
              onClick={() => setMobileSidebarOpen(false)}
            />
            
            {/* Drawer */}
            <aside className="relative w-72 max-w-[85vw] bg-[#f6f4ee] dark:bg-[#0d0f12] border-r border-[#e5e2d8] dark:border-[#22262a] flex flex-col justify-between p-4 overflow-y-auto z-10 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#c59836]">
                    ADMIN NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1 rounded-md text-[#8c897f] hover:text-[#171714] dark:hover:text-[#f5f4f0]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="space-y-1">
                  {PLATFORM_MENU.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = currentActiveTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveAdminTab(item.id);
                          setMobileSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-[#ebe7de] dark:bg-[#1a1f23] text-[#171714] dark:text-[#f5f4f0] font-bold border-l-2 border-[#c59836] shadow-sm'
                            : 'text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#efece3] dark:hover:bg-[#14171a]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <IconComponent size={16} className={isActive ? 'text-[#c59836]' : 'text-[#8c897f] dark:text-[#6e7275]'} />
                          <span className="truncate">{item.label}</span>
                        </div>

                        {item.count !== undefined && item.count > 0 && (
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                            isActive
                              ? 'bg-[#c59836] text-[#171714]'
                              : 'bg-[#e5e2d8] dark:bg-[#22262a] text-[#5e5d56] dark:text-[#8e908f]'
                          }`}>
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-[#e5e2d8] dark:border-[#22262a] space-y-2">
                <button
                  onClick={() => {
                    setCurrentTab('home');
                    setMobileSidebarOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] hover:bg-[#efece3] dark:hover:bg-[#14171a] rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Globe size={14} className="text-[#8c897f] dark:text-[#6e7275]" />
                    <span>Public Website</span>
                  </span>
                  <ArrowUpRight size={13} className="text-[#8c897f] dark:text-[#6e7275]" />
                </button>

                <button
                  onClick={() => {
                    logout();
                    setCurrentTab('home');
                    setMobileSidebarOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-mono text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* Main Workspace Content Area */}
        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden space-y-8">
          
          {/* =============================================================== */}
          {/* VIEW: OVERVIEW */}
          {/* =============================================================== */}
          {currentActiveTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] dark:text-[#8e908f] block mb-1">
                  ADMIN / ADMIN WORKSPACE
                </span>
                <h1 className="text-3xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                  Dashboard
                </h1>
                <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-0.5">
                  A live view of your authorized workspace.
                </p>
              </div>

              {/* Callout Card */}
              <div className="bg-[#fbfaf7] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-[#5e5d56] dark:text-[#8e908f]">
                      EXECUTIVE COMMAND CENTER · LIVE TELEMETRY
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#ece8de] dark:bg-[#1a1f23] text-[#5e5d56] dark:text-[#dfb15b] border border-[#dfdbcf] dark:border-[#282d30] font-semibold w-fit">
                    Zero-Trust RLS Active · AAL2 Enforced
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Platform Operations Dashboard
                  </h2>
                  <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-1 max-w-3xl leading-relaxed">
                    Unified live intelligence across client acquisition, engineering velocity, deliverables, commercial invoicing, and Zero-Trust cloud security.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => setNewLeadModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5"
                  >
                    <Plus size={13} className="stroke-[3]" />
                    <span>+ New Sales Lead</span>
                  </button>
                  <button
                    onClick={() => setActiveAdminTab('clients')}
                    className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282d30] text-[#171714] dark:text-[#f5f4f0] text-xs font-mono font-medium hover:bg-[#ece8de] dark:hover:bg-[#202528] transition-colors"
                  >
                    Client Organizations ({clients.length})
                  </button>
                  <button
                    onClick={() => setActiveAdminTab('projects')}
                    className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282d30] text-[#171714] dark:text-[#f5f4f0] text-xs font-mono font-medium hover:bg-[#ece8de] dark:hover:bg-[#202528] transition-colors"
                  >
                    Projects ({activeProjectsCount} Active)
                  </button>
                  <button
                    onClick={() => setActiveAdminTab('content')}
                    className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282d30] text-[#171714] dark:text-[#f5f4f0] text-xs font-mono font-medium hover:bg-[#ece8de] dark:hover:bg-[#202528] transition-colors"
                  >
                    CMS Hero Media
                  </button>
                  <button
                    onClick={() => setActiveAdminTab('analytics')}
                    className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282d30] text-[#171714] dark:text-[#f5f4f0] text-xs font-mono font-medium hover:bg-[#ece8de] dark:hover:bg-[#202528] transition-colors"
                  >
                    Executive Analytics
                  </button>
                </div>
              </div>

              {/* Metric Cards Row */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
                <div onClick={() => setActiveAdminTab('leads')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">SALES PIPELINE</span>
                    <Inbox size={14} className="text-[#c59836]" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">{leads.length}</div>
                  <div className="text-[10px] text-[#8c897f] font-mono mt-1">{newLeadsCount} new · {wonLeadsCount} won</div>
                </div>

                <div onClick={() => setActiveAdminTab('clients')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">CLIENT ACCOUNTS</span>
                    <Building2 size={14} className="text-[#c59836]" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">{clients.length}</div>
                  <div className="text-[10px] text-[#8c897f] font-mono mt-1">{clients.filter(c => c.status === 'Verified').length} verified orgs</div>
                </div>

                <div onClick={() => setActiveAdminTab('projects')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">ACTIVE PROJECTS</span>
                    <FolderGit2 size={14} className="text-[#c59836]" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">{activeProjectsCount}</div>
                  <div className="text-[10px] text-[#8c897f] font-mono mt-1">{projects.length} total · {workspaceTelemetry?.avgProjectProgress ?? avgProjectProgress}% avg prog</div>
                </div>

                <div onClick={() => setActiveAdminTab('billing')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">COMMERCIAL INVOICING</span>
                    <CreditCard size={14} className="text-[#c59836]" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">${totalBilledCollected.toLocaleString()}</div>
                  <div className="text-[10px] text-[#8c897f] font-mono mt-1">${pendingInvoicesTotal.toLocaleString()} pending · {invoices.length} invoices</div>
                </div>

                <div onClick={() => setActiveAdminTab('support')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">SUPPORT QUEUE</span>
                    <HelpCircle size={14} className="text-[#c59836]" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">{supportTickets.filter(s => s.status !== 'Resolved').length} Open</div>
                  <div className="text-[10px] text-[#8c897f] font-mono mt-1">{supportTickets.length} total · {criticalP1OpenCount} critical P1</div>
                </div>

                <div onClick={() => setActiveAdminTab('roles')} className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-xl p-4 shadow-sm hover:border-[#dfb15b]/60 transition-all cursor-pointer">
                  <div className="flex items-center justify-between text-[#8c897f]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">ZERO-TRUST GATE</span>
                    <ShieldCheck size={14} className="text-emerald-500" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#171714] dark:text-[#f5f4f0] font-mono mt-2">{currentUser?.mfaVerified ? 'AAL2' : 'AAL1'}</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono mt-1 font-semibold">
                    {currentUser?.mfaVerified ? 'Supabase RLS Enforced' : 'Verify Authenticator MFA'}
                  </div>
                </div>
              </div>

              {/* Two Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">SALES VELOCITY</span>
                      <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Lead Pipeline Funnel</h3>
                    </div>
                    <button onClick={() => setActiveAdminTab('leads')} className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1">
                      <span>View Pipeline</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[#5e5d56] dark:text-[#8e908f]">
                        <span>New Inbound Leads</span>
                        <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">{newLeadsCount}</span>
                      </div>
                      <div className="h-2 bg-[#ece8de] dark:bg-[#1c2022] rounded-full overflow-hidden">
                        <div className="h-full bg-[#dfb15b] rounded-full" style={{ width: `${leads.length ? (newLeadsCount / leads.length) * 100 : 0}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[#5e5d56] dark:text-[#8e908f]">
                        <span>Contacted & In Discovery</span>
                        <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">{leads.filter(l => l.status === 'Contacted').length}</span>
                      </div>
                      <div className="h-2 bg-[#ece8de] dark:bg-[#1c2022] rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${leads.length ? (leads.filter(l => l.status === 'Contacted').length / leads.length) * 100 : 0}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[#5e5d56] dark:text-[#8e908f]">
                        <span>Converted / Won Contracts</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">{wonLeadsCount}</span>
                      </div>
                      <div className="h-2 bg-[#ece8de] dark:bg-[#1c2022] rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${leads.length ? (wonLeadsCount / leads.length) * 100 : 0}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">DELIVERY VELOCITY</span>
                      <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Engineering Projects</h3>
                    </div>
                    <button onClick={() => setActiveAdminTab('projects')} className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1">
                      <span>View All</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>

                  {projects.length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#fbfaf7] dark:bg-[#141718] border border-dashed border-[#e5e2d8] dark:border-[#282d30] text-xs font-mono text-[#8c897f] text-center">
                      No active engineering projects recorded in Supabase yet.
                    </div>
                  ) : projects.map((proj) => (
                    <div key={proj.id} className="p-4 rounded-xl bg-[#fbfaf7] dark:bg-[#141718] border border-[#e5e2d8] dark:border-[#282d30] space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{proj.name}</h4>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold uppercase">{proj.status}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#c59836]">{proj.progress}%</span>
                      </div>
                      <div className="h-2 bg-[#ece8de] dark:bg-[#202528] rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${proj.progress}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8c897f]">
                        <span>Target: {proj.targetDate}</span>
                        <span>Client: {proj.clientOrg}</span>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#8c897f]">
                      Storage Engine: Supabase PostgreSQL{workspaceTelemetry ? ` · ${workspaceTelemetry.dbLatencyMs}ms` : ''}
                    </span>
                    <button onClick={runDbLatencyTest} className="text-[#c59836] hover:underline flex items-center gap-1">
                      <RefreshCw size={12} />
                      <span>Test DB Latency</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: SUPPORT (Real SLA Support Desk) */}
          {/* =============================================================== */}
          {currentActiveTab === 'support' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    SERVICE LEVEL AGREEMENT DESK
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Client Support & SLA Incidents
                  </h1>
                  <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-0.5">
                    Live client ticket dispatching, response SLA timers, and incident management
                  </p>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewTicketModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Open Support Ticket</span>
                  </button>
                )}
              </div>

              {/* Live Support Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#8c897f]">TICKETS RESOLVED RATE</span>
                  <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono block mt-1">
                    {supportResolvedPct !== null ? `${supportResolvedPct}%` : '—'}
                  </span>
                  <span className="text-[11px] text-[#8c897f] mt-0.5 block">
                    {supportResolvedCount} of {supportTickets.length} tickets resolved
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#8c897f]">AVERAGE RESOLUTION TIME</span>
                  <span className="text-2xl font-extrabold text-[#c59836] font-mono block mt-1">
                    {workspaceTelemetry?.avgTicketResolutionHours !== null &&
                    workspaceTelemetry?.avgTicketResolutionHours !== undefined
                      ? `${workspaceTelemetry.avgTicketResolutionHours} hrs`
                      : '—'}
                  </span>
                  <span className="text-[11px] text-[#8c897f] mt-0.5 block">Computed from resolved timestamps</span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#8c897f]">ACTIVE CRITICAL P1</span>
                  <span className={`text-2xl font-extrabold font-mono block mt-1 ${criticalP1OpenCount === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                    {criticalP1OpenCount} Incidents
                  </span>
                  <span className="text-[11px] text-[#8c897f] mt-0.5 block">
                    {criticalP1OpenCount === 0 ? 'Zero open P1 incidents' : 'Immediate escalation required'}
                  </span>
                </div>
              </div>

              {/* Tickets Table */}
              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                      <th className="p-3.5">Ticket ID & Subject</th>
                      <th className="p-3.5">Organization</th>
                      <th className="p-3.5">Priority</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">{isSuperAdmin ? 'Created & Actions' : 'Created'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                    {supportTickets.map((st) => (
                      <tr key={st.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                        <td className="p-3.5">
                          <span className="font-mono text-[#c59836] font-bold block">{st.ticketCode}</span>
                          <span className="font-bold text-[#171714] dark:text-[#f5f4f0] text-xs">{st.subject}</span>
                        </td>
                        <td className="p-3.5">
                          <span className="font-semibold text-[#171714] dark:text-[#f5f4f0] block">{st.clientOrg}</span>
                          <span className="text-[10px] font-mono text-[#8c897f]">{st.clientEmail}</span>
                        </td>
                        <td className="p-3.5 font-mono">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                            {st.priority}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                            {st.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-right font-mono text-[#8c897f]">
                          <span>{st.createdAt}</span>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-1.5 mt-1">
                              <button
                                onClick={() => {
                                  setEditingTicket(st);
                                  setEditTicketModalOpen(true);
                                }}
                                className="p-1 text-[#8c897f] hover:text-[#c59836]"
                                title="Edit Ticket"
                              >
                                <Edit3 size={12} />
                              </button>
                              <button
                                onClick={() => deleteSupportTicket(st.id)}
                                className="p-1 text-[#8c897f] hover:text-rose-500"
                                title="Delete Ticket"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: CONTENT (CMS) */}
          {/* =============================================================== */}
          {currentActiveTab === 'content' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    DYNAMIC CONTENT ENGINE
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    CMS Manager: Hero, Services & Mega Menu
                  </h1>
                  <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-0.5">
                    Modify public website copy, add or delete specialized engineering services, and manage menu items
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {contentSubTab === 'services' && (
                    <button
                      onClick={() => setNewServiceModalOpen(true)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5"
                    >
                      <Plus size={13} className="stroke-[3]" />
                      <span>+ Add Service</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Sub-tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-[#e5e2d8] dark:border-[#22262a] pb-3">
                <button
                  onClick={() => setContentSubTab('hero')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'hero' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Hero & Stats
                </button>
                <button
                  onClick={() => setContentSubTab('services')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'services' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Services ({services.length})
                </button>
                <button
                  onClick={() => setContentSubTab('megamenu')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'megamenu' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Mega Menu ({megaMenu.reduce((sum, c) => sum + c.items.length, 0)})
                </button>
                <button
                  onClick={() => setContentSubTab('about')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'about' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  About Page & Offices CMS
                </button>
                <button
                  onClick={() => setContentSubTab('casestudies')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'casestudies' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Portfolio ({caseStudies.length})
                </button>
                <button
                  onClick={() => setContentSubTab('techstack')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'techstack' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Tech Stack ({techStack.length})
                </button>
                <button
                  onClick={() => setContentSubTab('testimonials')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'testimonials' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Testimonials ({testimonials.length})
                </button>
                <button
                  onClick={() => setContentSubTab('process')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'process' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Lifecycle ({processSteps.length})
                </button>
                <button
                  onClick={() => setContentSubTab('industries')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'industries' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Sectors ({industries.length})
                </button>
                <button
                  onClick={() => setContentSubTab('faqs')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'faqs' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  FAQs ({faqs.length})
                </button>
                <button
                  onClick={() => setContentSubTab('verifications')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'verifications' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Verifications ({verifications.length})
                </button>
                <button
                  onClick={() => setContentSubTab('settings')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    contentSubTab === 'settings' ? 'bg-[#dfb15b] text-[#171714] font-bold shadow-sm' : 'bg-white dark:bg-[#15181a] border border-[#e5e2d8] dark:border-[#22262a]'
                  }`}
                >
                  Contact &amp; Offices CMS
                </button>
              </div>

              {/* Hero & Slides Editor (Exact Match Screenshot 2) */}
              {contentSubTab === 'hero' && (
                <div className="space-y-6">
                  {/* Card 1: Hero Copy Editor */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Badge Text</label>
                        <input
                          type="text"
                          value={hero.badgeText}
                          onChange={(e) => updateHero({ ...hero, badgeText: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Hero Primary Title</label>
                        <input
                          type="text"
                          value={hero.primaryTitle || `${hero.mainTitleStart} ${hero.highlightedWord} ${hero.mainTitleEnd}`}
                          onChange={(e) => updateHero({ ...hero, primaryTitle: e.target.value, mainTitleStart: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Hero Lead Paragraph</label>
                      <textarea
                        rows={3}
                        value={hero.leadParagraph || hero.subTitle}
                        onChange={(e) => updateHero({ ...hero, leadParagraph: e.target.value, subTitle: e.target.value })}
                        className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] resize-none focus:outline-none focus:border-[#dfb15b]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Primary CTA Button Label</label>
                        <input
                          type="text"
                          value={hero.primaryCtaLabel || hero.primaryCtaText}
                          onChange={(e) => updateHero({ ...hero, primaryCtaLabel: e.target.value, primaryCtaText: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Primary CTA Button URL</label>
                        <input
                          type="text"
                          value={hero.primaryCtaUrl || '/contact'}
                          onChange={(e) => updateHero({ ...hero, primaryCtaUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Secondary CTA Button Label</label>
                        <input
                          type="text"
                          value={hero.secondaryCtaLabel || hero.secondaryCtaText}
                          onChange={(e) => updateHero({ ...hero, secondaryCtaLabel: e.target.value, secondaryCtaText: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1 font-semibold">Secondary CTA Button URL</label>
                        <input
                          type="text"
                          value={hero.secondaryCtaUrl || '/portfolio'}
                          onChange={(e) => updateHero({ ...hero, secondaryCtaUrl: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          updateHero(hero);
                          showToast('Hero copy changes saved successfully.');
                        }}
                        className="px-5 py-2.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono shadow-sm transition-colors"
                      >
                        Save Hero Copy
                      </button>
                    </div>
                  </div>

                  {/* Card 2: CMS ENGINE • HERO MEDIA (Screenshot 2) */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#e5e2d8] dark:border-[#22262a]">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#c59836] font-bold block">
                          CMS ENGINE • HERO MEDIA
                        </span>
                        <h2 className="text-lg font-bold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                          Hero Rotating Slides (Multi-Image)
                        </h2>
                        <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-0.5">
                          Upload, publish, reorder, and configure media displayed in the hero showcase carousel.
                        </p>
                      </div>

                      {isSuperAdmin && (
                        <button
                          onClick={() => {
                            setSlideTitle('');
                            setSlideSubtitle('');
                            setSlideOrder(heroSlides.length + 1);
                            setSlideStatus('published');
                            setSlideMediaUrl('/brand/thecodexthrill-banner.jpg');
                            setNewSlideModalOpen(true);
                          }}
                          className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono shadow-sm flex items-center gap-1.5 w-fit shrink-0"
                        >
                          <Plus size={14} className="stroke-[3]" />
                          <span>+ Add Slide</span>
                        </button>
                      )}
                    </div>

                    <div className="border border-[#e5e2d8] dark:border-[#22262a] rounded-xl overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                            <th className="p-3.5">SLIDE & LABEL</th>
                            <th className="p-3.5">STATUS</th>
                            <th className="p-3.5">ORDER</th>
                            <th className="p-3.5">MEDIA PREVIEW</th>
                            <th className="p-3.5 text-right">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                          {heroSlides.map((slide) => (
                            <tr key={slide.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                              <td className="p-3.5">
                                <span className="font-bold text-[#171714] dark:text-[#f5f4f0] block text-xs">{slide.title}</span>
                                <span className="text-[11px] text-[#8c897f] font-mono">{slide.subtitle}</span>
                              </td>
                              <td className="p-3.5">
                                <span className="text-amber-600 dark:text-amber-400 font-mono text-[11px] font-semibold">
                                  {slide.status}
                                </span>
                              </td>
                              <td className="p-3.5 font-mono text-xs text-[#171714] dark:text-[#f5f4f0]">
                                {slide.order}
                              </td>
                              <td className="p-3.5">
                                <div className="flex items-center gap-2 max-w-sm">
                                  <div className="w-10 h-6 rounded bg-[#181b1d] border border-[#282d30] overflow-hidden shrink-0 flex items-center justify-center">
                                    {slide.mediaUrl.startsWith('http') || slide.mediaUrl.startsWith('/') ? (
                                      <img src={slide.mediaUrl} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                      <span className="text-[8px] font-mono text-[#8c897f]">IMG</span>
                                    )}
                                  </div>
                                  <span className="font-mono text-[11px] text-[#8c897f] truncate" title={slide.mediaUrl}>
                                    {slide.mediaUrl}
                                  </span>
                                </div>
                              </td>
                              <td className="p-3.5 text-right">
                                {isSuperAdmin ? (
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      onClick={() => {
                                        setEditingSlide(slide);
                                        setEditSlideModalOpen(true);
                                      }}
                                      className="px-2.5 py-1 rounded bg-[#ece8de] dark:bg-[#181b1d] hover:bg-[#e2ded2] text-[#171714] dark:text-[#f5f4f0] text-[11px] font-mono font-medium flex items-center gap-1"
                                      title="Edit Slide"
                                    >
                                      <Edit3 size={11} />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      onClick={() => deleteHeroSlide(slide.id)}
                                      className="p-1 rounded text-rose-500 hover:bg-rose-500/10 border border-rose-300 dark:border-rose-900/50"
                                      title="Delete Slide"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-mono text-[#8c897f]">Read-Only</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Announcement Bar & Live Stats Accordion/Section */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <span className="text-xs font-mono uppercase text-[#c59836] font-bold block">
                      Announcement Bar & Platform Metrics
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Banner Badge</label>
                        <input
                          type="text"
                          value={announcement.badge}
                          onChange={(e) => updateAnnouncement({ ...announcement, badge: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Banner Announcement Text</label>
                        <input
                          type="text"
                          value={announcement.text}
                          onChange={(e) => updateAnnouncement({ ...announcement, text: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                      {hero.stats.map((st) => (
                        <div key={st.id} className="p-3 rounded-xl bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] space-y-2">
                          <label className="block text-[10px] font-mono uppercase text-[#8c897f]">Metric: {st.label}</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={st.value}
                              onChange={(e) => updateHeroStat(st.id, { value: e.target.value })}
                              className="w-2/3 px-2 py-1.5 bg-white dark:bg-[#1a1f23] border border-[#dfdbcf] dark:border-[#282d30] rounded text-xs font-mono font-bold text-[#c59836]"
                            />
                            <input
                              type="text"
                              value={st.suffix}
                              onChange={(e) => updateHeroStat(st.id, { suffix: e.target.value })}
                              className="w-1/3 px-2 py-1.5 bg-white dark:bg-[#1a1f23] border border-[#dfdbcf] dark:border-[#282d30] rounded text-xs font-mono text-center"
                            />
                          </div>
                          <input
                            type="text"
                            value={st.label}
                            onChange={(e) => updateHeroStat(st.id, { label: e.target.value })}
                            className="w-full px-2 py-1 bg-white dark:bg-[#1a1f23] border border-[#dfdbcf] dark:border-[#282d30] rounded text-[11px]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Services CMS */}
              {contentSubTab === 'services' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-[#8c897f]">Showing {services.length} services configured in database</span>
                    {isSuperAdmin && (
                      <button
                        onClick={() => setNewServiceModalOpen(true)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5"
                      >
                        <Plus size={13} className="stroke-[3]" />
                        <span>+ Add Service</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((srv) => (
                      <div key={srv.id} className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">
                              {srv.category}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#c59836]">{srv.startingPrice}</span>
                          </div>
                          <h4 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0] mt-2">{srv.title}</h4>
                          <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-1 line-clamp-2">{srv.shortDesc}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {srv.features?.slice(0, 3).map((f, i) => (
                              <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f6f4ee] dark:bg-[#15181a] text-[#8c897f]">
                                ✓ {f}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#e5e2d8] dark:border-[#22262a] flex items-center justify-between text-xs font-mono">
                          <span className="text-[#8c897f]">{srv.turnaroundTime}</span>
                          {isSuperAdmin && (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingService(srv);
                                  setEditServiceModalOpen(true);
                                }}
                                className="text-[#c59836] hover:underline flex items-center gap-1 font-semibold"
                              >
                                <Edit3 size={13} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => deleteService(srv.id)}
                                className="text-rose-500 hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={13} />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mega Menu CMS */}
              {contentSubTab === 'megamenu' && (
                <div className="space-y-4">
                  {megaMenu.map((cat) => (
                    <div key={cat.id} className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-[#e5e2d8] dark:border-[#22262a]">
                        <div>
                          <h4 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{cat.label}</h4>
                          <span className="text-[11px] text-[#8c897f]">{cat.description}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-[#8c897f]">{cat.items.length} links</span>
                          {isSuperAdmin && (
                            <button
                              onClick={() => {
                                setMenuCatId(cat.id);
                                setMenuItemTitle('');
                                setMenuItemDesc('');
                                setMenuItemBadge('');
                                setNewMenuItemModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-[11px] font-bold font-mono flex items-center gap-1"
                            >
                              <Plus size={12} />
                              <span>Add Link</span>
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {cat.items.map((item) => (
                          <div key={item.id} className="p-2.5 rounded-lg bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] flex items-center justify-between">
                            <div className="pr-2">
                              <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] block">{item.title}</span>
                              <span className="text-[10px] text-[#8c897f] line-clamp-1">{item.description}</span>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[10px] font-mono text-[#c59836] font-bold px-1.5 py-0.5 rounded bg-[#c59836]/10">{item.tab}</span>
                              {isSuperAdmin && (
                                <>
                                  <button
                                    onClick={() => {
                                      setMenuCatId(cat.id);
                                      setEditingMenuItem(item);
                                      setEditMenuItemModalOpen(true);
                                    }}
                                    className="p-1 text-[#8c897f] hover:text-[#c59836]"
                                    title="Edit Link"
                                  >
                                    <Edit3 size={12} />
                                  </button>
                                  <button
                                    onClick={() => deleteMegaMenuItem(cat.id, item.id)}
                                    className="p-1 text-[#8c897f] hover:text-rose-500"
                                    title="Delete Link"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* About & Leadership CMS */}
              {contentSubTab === 'about' && (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <span className="text-xs font-mono uppercase text-[#c59836] font-bold block">
                      About Page Headline & Mission Copy
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Badge</label>
                        <input
                          type="text"
                          value={aboutContent.badge}
                          onChange={(e) => updateAboutContent({ ...aboutContent, badge: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Headline</label>
                        <input
                          type="text"
                          value={aboutContent.headline}
                          onChange={(e) => updateAboutContent({ ...aboutContent, headline: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mission Statement</label>
                      <textarea
                        rows={2}
                        value={aboutContent.missionStatement}
                        onChange={(e) => updateAboutContent({ ...aboutContent, missionStatement: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs resize-none"
                      />
                    </div>
                  </div>

                  {/* Architecture Pillars List */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-mono uppercase text-[#c59836] font-bold block">
                          Architecture Invariants & Pillars ({aboutContent.pillars.length})
                        </span>
                        <p className="text-xs text-[#8c897f]">Core non-negotiable architectural principles rendered on About Page</p>
                      </div>
                      {isSuperAdmin && (
                        <button
                          onClick={() => {
                            setPillarTitle('');
                            setPillarDesc('');
                            setNewPillarModalOpen(true);
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                        >
                          <Plus size={13} />
                          <span>Add Pillar</span>
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {aboutContent.pillars.map((pil) => (
                        <div key={pil.id} className="p-4 rounded-xl bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] flex flex-col justify-between space-y-2">
                          <div>
                            <span className="text-[10px] font-mono text-[#c59836] block font-semibold">{pil.iconName}</span>
                            <h5 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">{pil.title}</h5>
                            <p className="text-[11px] text-[#8c897f] mt-1 line-clamp-3">{pil.desc}</p>
                          </div>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#dfdbcf] dark:border-[#262a2d]">
                              <button
                                onClick={() => {
                                  setEditingPillar(pil);
                                  setEditPillarModalOpen(true);
                                }}
                                className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1"
                              >
                                <Edit3 size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => deletePillar(pil.id)}
                                className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={11} />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* About Page Regional Office Hubs & Direct Contact CMS */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                      <div>
                        <div className="flex items-center gap-2">
                          <Building2 size={16} className="text-[#dfb15b]" />
                          <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                            About Page Office Hubs &amp; Contact CMS
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase">
                            Super Admin Live Sync
                          </span>
                        </div>
                        <p className="text-xs text-[#8c897f] mt-0.5">
                          Manage Agra Corporate Headquarters &amp; Mathura Regional AI Lab addresses, phones, emails, and operating hours rendered on About Page.
                        </p>
                      </div>

                      {isSuperAdmin && (
                        <button
                          onClick={() => {
                            updateAboutContent(aboutContent);
                            showToast('About Page Office and Contact details saved to database.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5 shadow-sm transition-all shrink-0"
                        >
                          <Save size={13} />
                          <span>Save Office Details</span>
                        </button>
                      )}
                    </div>

                    {/* Section Level Title & Description */}
                    <div className="p-4 rounded-xl bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] space-y-3">
                      <span className="text-[10px] font-mono uppercase text-[#c59836] font-bold block">
                        Office Section Header (On About Page)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Section Badge</label>
                          <input
                            type="text"
                            value={aboutContent.offices?.sectionBadge || ''}
                            onChange={(e) => updateAboutContent({
                              ...aboutContent,
                              offices: { ...(aboutContent.offices || {}), sectionBadge: e.target.value }
                            })}
                            placeholder="Strategic Regional Infrastructure"
                            className="w-full px-3 py-2 bg-white dark:bg-[#101212] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Section Title</label>
                          <input
                            type="text"
                            value={aboutContent.offices?.sectionTitle || ''}
                            onChange={(e) => updateAboutContent({
                              ...aboutContent,
                              offices: { ...(aboutContent.offices || {}), sectionTitle: e.target.value }
                            })}
                            placeholder="Our Offices: Agra Head Office & Mathura Branch"
                            className="w-full px-3 py-2 bg-white dark:bg-[#101212] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-bold"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Section Subtitle / Description</label>
                        <input
                          type="text"
                          value={aboutContent.offices?.sectionDesc || ''}
                          onChange={(e) => updateAboutContent({
                            ...aboutContent,
                            offices: { ...(aboutContent.offices || {}), sectionDesc: e.target.value }
                          })}
                          placeholder="Serving clients with direct in-person availability and dedicated engineering desks across two premier hubs in Uttar Pradesh."
                          className="w-full px-3 py-2 bg-white dark:bg-[#101212] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                    </div>

                    {/* Dual Office Cards Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      
                      {/* Office 1: Agra Head Office */}
                      <div className="p-5 rounded-2xl bg-white dark:bg-[#131617] border-2 border-[#dfb15b]/30 space-y-4 shadow-sm">
                        <div className="flex items-center justify-between pb-2 border-b border-[#e5e2d8] dark:border-[#22262a]">
                          <div className="flex items-center gap-2">
                            <Building2 size={16} className="text-[#dfb15b]" />
                            <h4 className="text-xs font-bold font-mono text-[#171714] dark:text-[#f5f4f0] uppercase tracking-wider">
                              Agra Global Head Office
                            </h4>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#dfb15b] text-[#080909] font-bold">
                            CORPORATE HQ
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Card Title</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.agraTitle || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), agraTitle: e.target.value }
                                })}
                                placeholder="Head Office — Agra"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Card Subtitle</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.agraSubtitle || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), agraSubtitle: e.target.value }
                                })}
                                placeholder="Corporate Headquarters & Enterprise Architecture Center"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Agra Physical Address</label>
                            <input
                              type="text"
                              value={aboutContent.offices?.agraAddress || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), agraAddress: e.target.value }
                              })}
                              placeholder="Sanjay Place Commercial Hub, Agra, Uttar Pradesh 282002, India"
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Agra Direct Phone</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.agraPhone || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), agraPhone: e.target.value }
                                })}
                                placeholder="+91 99176 70047"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Agra Official Email</label>
                              <input
                                type="email"
                                value={aboutContent.offices?.agraEmail || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), agraEmail: e.target.value }
                                })}
                                placeholder="contact@thecodexthrill.com"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Operating Hours</label>
                            <input
                              type="text"
                              value={aboutContent.offices?.agraHours || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), agraHours: e.target.value }
                              })}
                              placeholder="Mon – Sat: 9:30 AM – 7:30 PM IST"
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Overview Description</label>
                            <textarea
                              rows={2}
                              value={aboutContent.offices?.agraDesc || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), agraDesc: e.target.value }
                              })}
                              placeholder="Located in the commercial nerve center of Agra..."
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs resize-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Office 2: Mathura Regional Branch & AI Lab */}
                      <div className="p-5 rounded-2xl bg-white dark:bg-[#131617] border-2 border-[#dfb15b]/30 space-y-4 shadow-sm">
                        <div className="flex items-center justify-between pb-2 border-b border-[#e5e2d8] dark:border-[#22262a]">
                          <div className="flex items-center gap-2">
                            <Cpu size={16} className="text-[#dfb15b]" />
                            <h4 className="text-xs font-bold font-mono text-[#171714] dark:text-[#f5f4f0] uppercase tracking-wider">
                              Mathura Regional Branch &amp; AI Lab
                            </h4>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#282a29] text-[#dfb15b] font-bold border border-[#dfb15b]/30">
                            INNOVATION HUB
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Card Title</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.mathuraTitle || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), mathuraTitle: e.target.value }
                                })}
                                placeholder="Branch Office — Mathura"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Card Subtitle</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.mathuraSubtitle || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), mathuraSubtitle: e.target.value }
                                })}
                                placeholder="High-Tech Product Development & AI Innovation Lab"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Physical Address</label>
                            <input
                              type="text"
                              value={aboutContent.offices?.mathuraAddress || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), mathuraAddress: e.target.value }
                              })}
                              placeholder="Krishna Nagar Tech Corridor, Mathura, Uttar Pradesh 281001, India"
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Lab Direct Phone</label>
                              <input
                                type="text"
                                value={aboutContent.offices?.mathuraPhone || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), mathuraPhone: e.target.value }
                                })}
                                placeholder="+91 99176 70047"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Lab Email</label>
                              <input
                                type="email"
                                value={aboutContent.offices?.mathuraEmail || ''}
                                onChange={(e) => updateAboutContent({
                                  ...aboutContent,
                                  offices: { ...(aboutContent.offices || {}), mathuraEmail: e.target.value }
                                })}
                                placeholder="mathura.office@thecodexthrill.com"
                                className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Operating Hours</label>
                            <input
                              type="text"
                              value={aboutContent.offices?.mathuraHours || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), mathuraHours: e.target.value }
                              })}
                              placeholder="Mon – Sat: 10:00 AM – 7:00 PM IST"
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Overview Description</label>
                            <textarea
                              rows={2}
                              value={aboutContent.offices?.mathuraDesc || ''}
                              onChange={(e) => updateAboutContent({
                                ...aboutContent,
                                offices: { ...(aboutContent.offices || {}), mathuraDesc: e.target.value }
                              })}
                              placeholder="Situated in the vibrant cultural & tech corridor of Mathura..."
                              className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs resize-none"
                            />
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio Case Studies CMS */}
              {contentSubTab === 'casestudies' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-[#8c897f]">Showing {caseStudies.length} case studies configured</span>
                    {isSuperAdmin && (
                      <button
                        onClick={() => {
                          setCsTitle('');
                          setCsClient('');
                          setCsSummary('');
                          setCsImageUrl('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80');
                          setCsLiveUrl('https://demo.thecodexthrill.com/project');
                          setCsProjectType('Web Platform');
                          setCsTechStack('Next.js 15, TypeScript, PostgreSQL, Docker');
                          setCsMetric1('99.99%');
                          setCsLabel1('SLA Uptime');
                          setNewCaseStudyModalOpen(true);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>+ Add Case Study</span>
                      </button>
                    )}
                  </div>
                  <div className="space-y-3">
                    {caseStudies.map((cs) => (
                      <div key={cs.id} className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-12 rounded-lg bg-[#181a1b] border border-[#282d30] overflow-hidden shrink-0">
                            {cs.imageUrl ? (
                              <img src={cs.imageUrl} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-[#8c897f] font-mono">IMG</div>
                            )}
                          </div>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold uppercase">{cs.industry}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/5 dark:bg-white/5 text-[#7d7c75] font-semibold">{cs.projectType || 'Web Platform'}</span>
                              <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{cs.title}</span>
                            </div>
                            <p className="text-xs text-[#8c897f] max-w-2xl line-clamp-2">{cs.summary}</p>
                            <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#c59836] font-bold">
                              <span>{cs.impactMetric1} {cs.impactLabel1}</span>
                              <span>·</span>
                              <span>Client: {cs.client}</span>
                              {cs.liveUrl && (
                                <>
                                  <span>·</span>
                                  <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[#dfb15b] hover:underline flex items-center gap-0.5">
                                    <span>Live URL</span>
                                    <ExternalLink size={10} />
                                  </a>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        {isSuperAdmin && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => {
                                setEditingCaseStudy(cs);
                                setEditCaseStudyModalOpen(true);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#c59836] hover:bg-[#e2ded2] flex items-center gap-1"
                            >
                              <Edit3 size={12} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => deleteCaseStudy(cs.id)}
                              className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack CMS */}
              {contentSubTab === 'techstack' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-[#8c897f]">Showing {techStack.length} production technologies</span>
                    {isSuperAdmin && (
                      <button
                        onClick={() => {
                          setTechName('');
                          setNewTechModalOpen(true);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>+ Add Technology</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {techStack.map((tech) => (
                      <div key={tech.id} className="p-3.5 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] block">{tech.name}</span>
                          <span className="text-[10px] font-mono text-[#8c897f]">{tech.category} · {tech.level}</span>
                        </div>
                        {isSuperAdmin && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingTech(tech);
                                setEditTechModalOpen(true);
                              }}
                              className="p-1 text-[#8c897f] hover:text-[#c59836]"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              onClick={() => deleteTechItem(tech.id)}
                              className="p-1 text-[#8c897f] hover:text-rose-500"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Testimonials CMS */}
              {contentSubTab === 'testimonials' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-[#8c897f]">Showing {testimonials.length} client reviews</span>
                    {isSuperAdmin && (
                      <button
                        onClick={() => {
                          setTestClientName('');
                          setTestCompany('');
                          setTestReview('');
                          setNewTestimonialModalOpen(true);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>+ Add Review</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {testimonials.map((test) => (
                      <div key={test.id} className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{test.clientName}</span>
                            <span className="text-[10px] font-mono text-[#dfb15b] font-bold">★ {test.rating}.0 / 5.0</span>
                          </div>
                          <span className="text-[10px] text-[#8c897f] block">{test.role} · {test.company}</span>
                          <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-1.5 italic">"{test.review}"</p>
                        </div>
                        {isSuperAdmin && (
                          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                            <button
                              onClick={() => {
                                setEditingTestimonial(test);
                                setEditTestimonialModalOpen(true);
                              }}
                              className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1"
                            >
                              <Edit3 size={11} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => deleteTestimonial(test.id)}
                              className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                            >
                              <Trash2 size={11} />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6-Stage Delivery Lifecycle CMS (cms_process_steps) */}
              {contentSubTab === 'process' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <span className="text-xs font-mono text-[#8c897f]">
                      Manage structured delivery lifecycle stages ({processSteps.length} stages synced with PostgreSQL)
                    </span>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingStep(null);
                          setStepDraft({
                            stepNumber: String(processSteps.length + 1).padStart(2, '0'),
                            phaseName: `Stage ${String(processSteps.length + 1).padStart(2, '0')}`,
                            name: '',
                            duration: 'Week 1',
                            summary: '',
                            deliverablesText: '',
                            qualityGate: 'Verified Sign-Off',
                            order: processSteps.length + 1,
                          });
                          setNewStepOpen(!newStepOpen);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>Add Delivery Stage</span>
                      </button>
                    )}
                  </div>

                  {(newStepOpen || editingStep) && isSuperAdmin && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#dfb15b]/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                          {editingStep ? `Edit Stage: ${editingStep.name}` : 'Create Delivery Stage'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setNewStepOpen(false);
                            setEditingStep(null);
                          }}
                          className="text-xs text-[#8c897f] hover:text-[#171714] dark:hover:text-white"
                          aria-label="Close stage editor"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          value={editingStep ? editingStep.stepNumber : stepDraft.stepNumber}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, stepNumber: e.target.value })
                            : setStepDraft({ ...stepDraft, stepNumber: e.target.value })}
                          placeholder="01"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                        <input
                          type="text"
                          value={editingStep ? editingStep.phaseName : stepDraft.phaseName}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, phaseName: e.target.value })
                            : setStepDraft({ ...stepDraft, phaseName: e.target.value })}
                          placeholder="Stage 01 · Discovery"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={editingStep ? editingStep.name : stepDraft.name}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, name: e.target.value })
                            : setStepDraft({ ...stepDraft, name: e.target.value })}
                          placeholder="Stage Title"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={editingStep ? editingStep.duration : stepDraft.duration}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, duration: e.target.value })
                            : setStepDraft({ ...stepDraft, duration: e.target.value })}
                          placeholder="Week 1–2"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={editingStep ? editingStep.summary : stepDraft.summary}
                        onChange={(e) => editingStep
                          ? setEditingStep({ ...editingStep, summary: e.target.value })
                          : setStepDraft({ ...stepDraft, summary: e.target.value })}
                        placeholder="Engineering stage summary..."
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={editingStep ? editingStep.deliverables.join(', ') : stepDraft.deliverablesText}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, deliverables: e.target.value.split(',').map(v => v.trim()).filter(Boolean) })
                            : setStepDraft({ ...stepDraft, deliverablesText: e.target.value })}
                          placeholder="Comma-separated deliverables"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={editingStep ? editingStep.qualityGate : stepDraft.qualityGate}
                          onChange={(e) => editingStep
                            ? setEditingStep({ ...editingStep, qualityGate: e.target.value })
                            : setStepDraft({ ...stepDraft, qualityGate: e.target.value })}
                          placeholder="Quality Gate Sign-Off"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (editingStep) {
                              updateProcessStep(editingStep.id, editingStep);
                              setEditingStep(null);
                            } else {
                              if (!stepDraft.name.trim() || !stepDraft.summary.trim()) {
                                showToast('Stage title and summary are required.');
                                return;
                              }
                              addProcessStep({
                                stepNumber: stepDraft.stepNumber,
                                phaseName: stepDraft.phaseName,
                                name: stepDraft.name,
                                duration: stepDraft.duration,
                                iconName: 'Compass',
                                summary: stepDraft.summary,
                                deliverables: stepDraft.deliverablesText.split(',').map(v => v.trim()).filter(Boolean),
                                qualityGate: stepDraft.qualityGate,
                                status: 'published',
                                order: Number(stepDraft.order) || 1,
                              });
                              setNewStepOpen(false);
                            }
                          }}
                          className="px-4 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                        >
                          <Save size={13} />
                          <span>Save to Database</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {processSteps
                      .slice()
                      .sort((a, b) => a.order - b.order)
                      .map((step) => (
                        <div key={step.id} className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] space-y-2 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-mono">
                              <span className="font-bold text-[#dfb15b]">{step.stepNumber} · {step.duration}</span>
                              <span className="text-[10px] text-[#8c897f] uppercase">{step.status}</span>
                            </div>
                            <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{step.name}</h4>
                            <p className="text-[11px] text-[#5e5d56] dark:text-[#8e908f]">{step.summary}</p>
                            <p className="text-[10px] font-mono text-[#c59836]">Gate: {step.qualityGate}</p>
                          </div>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                              <button
                                type="button"
                                onClick={() => {
                                  setNewStepOpen(false);
                                  setEditingStep(step);
                                }}
                                className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1"
                              >
                                <Edit3 size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProcessStep(step.id)}
                                className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={11} />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Sector / Industry Capabilities CMS (cms_industries) */}
              {contentSubTab === 'industries' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <span className="text-xs font-mono text-[#8c897f]">
                      Manage homepage Sector Capabilities ({industries.length} sectors synced with PostgreSQL)
                    </span>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingIndustry(null);
                          setIndustryDraft({
                            title: '',
                            accent: 'Enterprise Ready',
                            iconName: 'CreditCard',
                            challenge: '',
                            solution: '',
                            tagsText: 'PostgreSQL RLS, Zero-Trust, Cloud Scale',
                            metrics: '99.99% Uptime',
                            order: industries.length + 1,
                          });
                          setNewIndustryOpen(!newIndustryOpen);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>Add Sector Capability</span>
                      </button>
                    )}
                  </div>

                  {(newIndustryOpen || editingIndustry) && isSuperAdmin && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#dfb15b]/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                          {editingIndustry ? `Edit Sector: ${editingIndustry.title}` : 'Create Sector Capability'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setNewIndustryOpen(false);
                            setEditingIndustry(null);
                          }}
                          className="text-xs text-[#8c897f]"
                          aria-label="Close sector editor"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={editingIndustry ? editingIndustry.title : industryDraft.title}
                          onChange={(e) => editingIndustry
                            ? setEditingIndustry({ ...editingIndustry, title: e.target.value })
                            : setIndustryDraft({ ...industryDraft, title: e.target.value })}
                          placeholder="Sector Title (e.g. FinTech & Banking)"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={editingIndustry ? editingIndustry.metrics : industryDraft.metrics}
                          onChange={(e) => editingIndustry
                            ? setEditingIndustry({ ...editingIndustry, metrics: e.target.value })
                            : setIndustryDraft({ ...industryDraft, metrics: e.target.value })}
                          placeholder="Impact Metric (e.g. 99.99% Uptime)"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                        <select
                          value={editingIndustry ? editingIndustry.iconName : industryDraft.iconName}
                          onChange={(e) => editingIndustry
                            ? setEditingIndustry({ ...editingIndustry, iconName: e.target.value })
                            : setIndustryDraft({ ...industryDraft, iconName: e.target.value })}
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        >
                          <option value="CreditCard">FinTech / Payments</option>
                          <option value="Activity">HealthTech / Telemetry</option>
                          <option value="Truck">Logistics / Fleet</option>
                          <option value="ShoppingBag">E-Commerce / Retail</option>
                          <option value="Cpu">Autonomous AI</option>
                          <option value="Layers">B2B SaaS / CRM</option>
                          <option value="Building2">Enterprise Systems</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <textarea
                          rows={2}
                          value={editingIndustry ? editingIndustry.challenge : industryDraft.challenge}
                          onChange={(e) => editingIndustry
                            ? setEditingIndustry({ ...editingIndustry, challenge: e.target.value })
                            : setIndustryDraft({ ...industryDraft, challenge: e.target.value })}
                          placeholder="Industry Challenge..."
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <textarea
                          rows={2}
                          value={editingIndustry ? editingIndustry.solution : industryDraft.solution}
                          onChange={(e) => editingIndustry
                            ? setEditingIndustry({ ...editingIndustry, solution: e.target.value })
                            : setIndustryDraft({ ...industryDraft, solution: e.target.value })}
                          placeholder="Engineering Solution..."
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={editingIndustry ? editingIndustry.complianceTags.join(', ') : industryDraft.tagsText}
                        onChange={(e) => editingIndustry
                          ? setEditingIndustry({ ...editingIndustry, complianceTags: e.target.value.split(',').map(v => v.trim()).filter(Boolean) })
                          : setIndustryDraft({ ...industryDraft, tagsText: e.target.value })}
                        placeholder="Comma-separated compliance & stack tags"
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (editingIndustry) {
                              updateIndustry(editingIndustry.id, editingIndustry);
                              setEditingIndustry(null);
                            } else {
                              if (!industryDraft.title.trim() || !industryDraft.solution.trim()) {
                                showToast('Sector title and solution are required.');
                                return;
                              }
                              addIndustry({
                                slug: industryDraft.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                                title: industryDraft.title,
                                accent: industryDraft.accent || 'Enterprise Ready',
                                iconName: industryDraft.iconName,
                                challenge: industryDraft.challenge || industryDraft.solution,
                                solution: industryDraft.solution,
                                complianceTags: industryDraft.tagsText.split(',').map(v => v.trim()).filter(Boolean),
                                metrics: industryDraft.metrics,
                                status: 'published',
                                order: Number(industryDraft.order) || 1,
                              });
                              setNewIndustryOpen(false);
                            }
                          }}
                          className="px-4 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                        >
                          <Save size={13} />
                          <span>Save Sector to Database</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {industries
                      .slice()
                      .sort((a, b) => a.order - b.order)
                      .map((ind) => (
                        <div key={ind.id} className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] space-y-2 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#c59836]">
                              <span>{ind.metrics}</span>
                              <span className="uppercase">{ind.status}</span>
                            </div>
                            <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{ind.title}</h4>
                            <p className="text-[11px] text-[#5e5d56] dark:text-[#8e908f]">{ind.solution}</p>
                            <p className="text-[10px] font-mono text-[#8c897f]">{ind.complianceTags.join(' · ')}</p>
                          </div>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                              <button
                                type="button"
                                onClick={() => {
                                  setNewIndustryOpen(false);
                                  setEditingIndustry(ind);
                                }}
                                className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1"
                              >
                                <Edit3 size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteIndustry(ind.id)}
                                className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={11} />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Engineering FAQs CMS (cms_faqs) */}
              {contentSubTab === 'faqs' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <span className="text-xs font-mono text-[#8c897f]">
                      Manage homepage &amp; SEO Frequently Asked Questions ({faqs.length} FAQs synced with PostgreSQL)
                    </span>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFaq(null);
                          setFaqDraft({ question: '', answer: '', category: 'Engineering', order: faqs.length + 1 });
                          setNewFaqOpen(!newFaqOpen);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>Add FAQ Item</span>
                      </button>
                    )}
                  </div>

                  {(newFaqOpen || editingFaq) && isSuperAdmin && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#dfb15b]/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                          {editingFaq ? 'Edit FAQ Entry' : 'Create FAQ Entry'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setNewFaqOpen(false);
                            setEditingFaq(null);
                          }}
                          className="text-xs text-[#8c897f]"
                          aria-label="Close FAQ editor"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={editingFaq ? editingFaq.question : faqDraft.question}
                          onChange={(e) => editingFaq
                            ? setEditingFaq({ ...editingFaq, question: e.target.value })
                            : setFaqDraft({ ...faqDraft, question: e.target.value })}
                          placeholder="FAQ Question"
                          className="sm:col-span-2 px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={editingFaq ? editingFaq.category : faqDraft.category}
                          onChange={(e) => editingFaq
                            ? setEditingFaq({ ...editingFaq, category: e.target.value })
                            : setFaqDraft({ ...faqDraft, category: e.target.value })}
                          placeholder="Category (e.g. Pricing)"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={editingFaq ? editingFaq.answer : faqDraft.answer}
                        onChange={(e) => editingFaq
                          ? setEditingFaq({ ...editingFaq, answer: e.target.value })
                          : setFaqDraft({ ...faqDraft, answer: e.target.value })}
                        placeholder="Detailed transparent answer..."
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (editingFaq) {
                              updateFaq(editingFaq.id, editingFaq);
                              setEditingFaq(null);
                            } else {
                              if (!faqDraft.question.trim() || !faqDraft.answer.trim()) {
                                showToast('FAQ question and answer are required.');
                                return;
                              }
                              addFaq({
                                question: faqDraft.question,
                                answer: faqDraft.answer,
                                category: faqDraft.category || 'General',
                                status: 'published',
                                order: Number(faqDraft.order) || 1,
                              });
                              setNewFaqOpen(false);
                            }
                          }}
                          className="px-4 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                        >
                          <Save size={13} />
                          <span>Save FAQ to Database</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {faqs
                      .slice()
                      .sort((a, b) => a.order - b.order)
                      .map((faq) => (
                        <div key={faq.id} className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] space-y-2 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#c59836]">
                              <span>{faq.category}</span>
                              <span className="uppercase">{faq.status}</span>
                            </div>
                            <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{faq.question}</h4>
                            <p className="text-[11px] text-[#5e5d56] dark:text-[#8e908f]">{faq.answer}</p>
                          </div>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                              <button
                                type="button"
                                onClick={() => {
                                  setNewFaqOpen(false);
                                  setEditingFaq(faq);
                                }}
                                className="text-xs font-mono text-[#c59836] hover:underline flex items-center gap-1"
                              >
                                <Edit3 size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteFaq(faq.id)}
                                className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={11} />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Deliverable & Code Warranty Registry CMS */}
              {contentSubTab === 'verifications' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <span className="text-xs font-mono text-[#8c897f]">
                      Issue &amp; revoke cryptographic certificates resolved publicly at /verify ({verifications.length} records)
                    </span>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setVerificationDraft({
                            verificationCode: `TCT-PRJ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
                            recipientName: '',
                            projectTitle: '',
                            type: 'Project Delivery Sign-off',
                            issueDate: new Date().toISOString().slice(0, 10),
                            validUntil: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
                            status: 'Valid',
                            stackText: 'Next.js, TypeScript, PostgreSQL RLS',
                            deliverablesText: '100% Repository Handover, Automated QA & Security Sign-Off',
                            gitCommitHash: '',
                            leadArchitect: 'TheCodexThrill Engineering Board',
                          });
                          setNewVerificationOpen(!newVerificationOpen);
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                      >
                        <Plus size={13} />
                        <span>Issue Verification Certificate</span>
                      </button>
                    )}
                  </div>

                  {newVerificationOpen && isSuperAdmin && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#dfb15b]/50 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={verificationDraft.verificationCode}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, verificationCode: e.target.value })}
                          placeholder="TCT-PRJ-2026-9901"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                        <input
                          type="text"
                          value={verificationDraft.recipientName}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, recipientName: e.target.value })}
                          placeholder="Client Organization Name"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={verificationDraft.projectTitle}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, projectTitle: e.target.value })}
                          placeholder="Delivered System / Release Title"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={verificationDraft.stackText}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, stackText: e.target.value })}
                          placeholder="Architecture Stack (comma-separated)"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                        <input
                          type="text"
                          value={verificationDraft.gitCommitHash}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, gitCommitHash: e.target.value })}
                          placeholder="Git Commit SHA"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                        <input
                          type="text"
                          value={verificationDraft.leadArchitect}
                          onChange={(e) => setVerificationDraft({ ...verificationDraft, leadArchitect: e.target.value })}
                          placeholder="Signing Lead Architect"
                          className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setNewVerificationOpen(false)}
                          className="px-3 py-1.5 rounded-lg border border-[#dfdbcf] dark:border-[#262a2d] text-xs font-mono"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!verificationDraft.verificationCode.trim() || !verificationDraft.recipientName.trim() || !verificationDraft.projectTitle.trim()) {
                              showToast('Certificate code, recipient, and project title are required.');
                              return;
                            }
                            addVerification({
                              verificationCode: verificationDraft.verificationCode.trim().toUpperCase(),
                              recipientName: verificationDraft.recipientName.trim(),
                              projectTitle: verificationDraft.projectTitle.trim(),
                              type: verificationDraft.type,
                              issueDate: verificationDraft.issueDate,
                              validUntil: verificationDraft.validUntil,
                              status: verificationDraft.status,
                              architectureStack: verificationDraft.stackText.split(',').map(s => s.trim()).filter(Boolean),
                              deliverables: verificationDraft.deliverablesText.split(',').map(s => s.trim()).filter(Boolean),
                              gitCommitHash: verificationDraft.gitCommitHash || 'verified-release',
                              leadArchitect: verificationDraft.leadArchitect,
                              issuer: 'TheCodexThrill India Engineering Board',
                            });
                            setNewVerificationOpen(false);
                          }}
                          className="px-4 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5"
                        >
                          <ShieldCheck size={13} />
                          <span>Issue &amp; Persist Certificate</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {verifications.map((ver) => (
                      <div key={ver.id} className="p-4 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] space-y-2 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="font-bold text-[#dfb15b]">{ver.verificationCode}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ver.status === 'Valid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                              {ver.status}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">{ver.projectTitle}</h4>
                          <p className="text-[11px] text-[#5e5d56] dark:text-[#8e908f]">Client: {ver.recipientName} · {ver.type}</p>
                        </div>
                        {isSuperAdmin && (
                          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                            <button
                              type="button"
                              onClick={() =>
                                updateVerification(ver.id, {
                                  status: ver.status === 'Valid' ? 'Revoked' : 'Valid',
                                })
                              }
                              className="text-xs font-mono text-[#c59836] hover:underline"
                            >
                              {ver.status === 'Valid' ? 'Mark Revoked' : 'Restore Valid'}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteVerification(ver.id)}
                              className="text-xs font-mono text-rose-500 hover:underline flex items-center gap-1"
                            >
                              <Trash2 size={11} />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact & Brand Settings CMS */}
              {contentSubTab === 'settings' && (
                <div className="space-y-6">
                  
                  {/* Card 1: Direct Communications & Advisory */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                      <div>
                        <span className="text-xs font-mono uppercase text-[#c59836] font-bold block">
                          General Communications & Contact Desk
                        </span>
                        <p className="text-xs text-[#8c897f]">
                          Configures primary emails, phone, and advisory notices on Contact and About pages.
                        </p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase">
                        Real-time Sync
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Primary Phone / WhatsApp</label>
                        <input
                          type="text"
                          value={settings.phone}
                          onChange={(e) => updateSettings({ ...settings, phone: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">General Inquiries Email</label>
                        <input
                          type="email"
                          value={settings.email}
                          onChange={(e) => updateSettings({ ...settings, email: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">SLA Support Email</label>
                        <input
                          type="email"
                          value={settings.supportEmail || ''}
                          onChange={(e) => updateSettings({ ...settings, supportEmail: e.target.value })}
                          placeholder="support@thecodexthrill.com"
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Security Disclosures Email</label>
                        <input
                          type="email"
                          value={settings.securityEmail}
                          onChange={(e) => updateSettings({ ...settings, securityEmail: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Response Time Notice / SLA</label>
                      <input
                        type="text"
                        value={settings.responseTimeNotice || ''}
                        onChange={(e) => updateSettings({ ...settings, responseTimeNotice: e.target.value })}
                        placeholder="We respond to all technical inquiries with a preliminary architectural assessment within 2 business hours."
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  {/* Card 2: Agra Head Office CMS */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                      <Building2 size={16} className="text-[#dfb15b]" />
                      <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                        Global Head Office — Agra (CMS)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Agra Physical Address</label>
                        <input
                          type="text"
                          value={settings.agraAddress || settings.address}
                          onChange={(e) => updateSettings({ 
                            ...settings, 
                            agraAddress: e.target.value,
                            address: e.target.value 
                          })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Agra Office Operating Hours</label>
                        <input
                          type="text"
                          value={settings.workingHours || ''}
                          onChange={(e) => updateSettings({ ...settings, workingHours: e.target.value })}
                          placeholder="Mon – Sat: 9:30 AM – 7:30 PM IST"
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Mathura Regional Branch & AI Lab CMS */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                      <Cpu size={16} className="text-[#dfb15b]" />
                      <span className="text-xs font-mono uppercase text-[#c59836] font-bold">
                        Regional Branch &amp; AI Lab — Mathura (CMS)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Physical Address</label>
                        <input
                          type="text"
                          value={settings.mathuraAddress || ''}
                          onChange={(e) => updateSettings({ ...settings, mathuraAddress: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Operating Hours</label>
                        <input
                          type="text"
                          value={settings.mathuraWorkingHours || ''}
                          onChange={(e) => updateSettings({ ...settings, mathuraWorkingHours: e.target.value })}
                          placeholder="Mon – Sat: 10:00 AM – 7:00 PM IST"
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Lab Direct Email</label>
                        <input
                          type="email"
                          value={settings.mathuraEmail || ''}
                          onChange={(e) => updateSettings({ ...settings, mathuraEmail: e.target.value })}
                          placeholder="mathura.office@thecodexthrill.com"
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Mathura Lab Direct Phone</label>
                        <input
                          type="text"
                          value={settings.mathuraPhone || ''}
                          onChange={(e) => updateSettings({ ...settings, mathuraPhone: e.target.value })}
                          placeholder="+91 99176 70047"
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Brand Metadata & Production Domain */}
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                    <span className="text-xs font-mono uppercase text-[#c59836] font-bold block">
                      Brand Metadata &amp; Production Origin
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company Legal Name</label>
                        <input
                          type="text"
                          value={settings.companyName}
                          onChange={(e) => updateSettings({ ...settings, companyName: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Tagline</label>
                        <input
                          type="text"
                          value={settings.tagline}
                          onChange={(e) => updateSettings({ ...settings, tagline: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Canonical Origin</label>
                        <input
                          type="text"
                          value={settings.canonicalOrigin}
                          onChange={(e) => updateSettings({ ...settings, canonicalOrigin: e.target.value })}
                          className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                        />
                      </div>
                    </div>

                    {isSuperAdmin && (
                      <div className="pt-3 border-t border-[#e5e2d8] dark:border-[#22262a] flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            updateSettings(settings);
                            showToast('Contact, office & brand settings synced to Supabase.');
                          }}
                          className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono flex items-center gap-1.5 shadow-sm"
                        >
                          <Save size={13} />
                          <span>Save All Contact &amp; Office Details</span>
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: TEAM (Exact Match Screenshot 1 - Directory // Supabase Auth) */}
          {/* =============================================================== */}
          {currentActiveTab === 'team' && (() => {
            const filteredTeamUsers = users.filter((u) => {
              const q = teamSearch.toLowerCase();
              const matchesSearch = 
                !teamSearch ||
                (u.username && u.username.toLowerCase().includes(q)) ||
                u.fullName.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                u.id.toLowerCase().includes(q);

              const matchesAccess = 
                teamAccessFilter === 'All access states' ||
                (u.accessState && u.accessState === teamAccessFilter);

              const matchesRole = 
                teamRoleFilter === 'All roles & scopes' ||
                u.role === teamRoleFilter;

              const matchesClass = 
                teamClassFilter === 'All classifications' ||
                (u.accountType && u.accountType === teamClassFilter);

              const matchesMfa = 
                teamMfaFilter === 'All MFA states' ||
                (u.mfaStatus && u.mfaStatus === teamMfaFilter);

              return matchesSearch && matchesAccess && matchesRole && matchesClass && matchesMfa;
            });

            return (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                      SUPABASE AUTH &amp; RBAC DIRECTORY
                    </span>
                    <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                      Team Members &amp; Identity Governance
                    </h1>
                  </div>
                  {isSuperAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setNewUserFullName('');
                        setNewUserEmail('');
                        setNewUserRole('Developer');
                        setNewUserModalOpen(true);
                      }}
                      className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                    >
                      <Plus size={14} className="stroke-[3]" />
                      <span>Add / Invite Team Member</span>
                    </button>
                  )}
                </div>

                {/* Filters Row (Screenshot 1) */}
                <div className="flex flex-wrap items-center gap-2.5 bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-xl p-3 shadow-sm">
                  <div className="flex-1 min-w-[200px]">
                    <input
                      type="text"
                      value={teamSearch}
                      onChange={(e) => setTeamSearch(e.target.value)}
                      placeholder="Search directory..."
                      className="w-full px-3 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                    />
                  </div>

                  <select
                    value={teamAccessFilter}
                    onChange={(e) => setTeamAccessFilter(e.target.value)}
                    className="px-3 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#5e5d56] dark:text-[#8e908f] focus:outline-none"
                  >
                    <option value="All access states">All access states</option>
                    <option value="Protected Owner">Protected Owner</option>
                    <option value="Active Access">Active Access</option>
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Revoked">Revoked</option>
                  </select>

                  <select
                    value={teamRoleFilter}
                    onChange={(e) => setTeamRoleFilter(e.target.value)}
                    className="px-3 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#5e5d56] dark:text-[#8e908f] focus:outline-none"
                  >
                    <option value="All roles & scopes">All roles & scopes</option>
                    <option value="Super Admin">Super Admin</option>
                    <option value="Platform Admin">Platform Admin</option>
                    <option value="No platform role">No platform role</option>
                    <option value="Organization Owner">Organization Owner</option>
                  </select>

                  <select
                    value={teamClassFilter}
                    onChange={(e) => setTeamClassFilter(e.target.value)}
                    className="px-3 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#5e5d56] dark:text-[#8e908f] focus:outline-none"
                  >
                    <option value="All classifications">All classifications</option>
                    <option value="Verified Account">Verified Account</option>
                    <option value="Test Artifact">Test Artifact</option>
                  </select>

                  <select
                    value={teamMfaFilter}
                    onChange={(e) => setTeamMfaFilter(e.target.value)}
                    className="px-3 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#5e5d56] dark:text-[#8e908f] focus:outline-none"
                  >
                    <option value="All MFA states">All MFA states</option>
                    <option value="Verified TOTP (1)">Verified TOTP (1)</option>
                    <option value="No Factor Enrolled">No Factor Enrolled</option>
                  </select>
                </div>

                {/* Summary Count Row */}
                <div className="flex items-center justify-between text-xs font-mono text-[#8c897f] px-1">
                  <span>
                    {usersLoading
                      ? 'Loading Supabase Auth & RBAC directory...'
                      : `Showing ${filteredTeamUsers.length} matching accounts (total ${users.length} in Supabase Auth)`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void refreshAdminUsers()}
                      className="px-2.5 py-1 rounded bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] text-xs font-mono hover:border-[#dfb15b] flex items-center gap-1"
                    >
                      <RefreshCw size={11} className={usersLoading ? 'animate-spin' : ''} />
                      <span>Sync Supabase</span>
                    </button>
                  </div>
                </div>

                {/* Mobile Card Directory (< 768px) — zero hidden columns */}
                <div className="md:hidden space-y-3">
                  {filteredTeamUsers.map((usr) => {
                    const isProtected = Boolean(usr.isSuperAdmin || usr.role === 'Super Admin');
                    const draftRole = userRoleDrafts[usr.id] ?? (
                      ['Platform Admin', 'Developer', 'Support Staff'].includes(usr.role)
                        ? usr.role
                        : 'No platform role'
                    );
                    return (
                      <div key={usr.id} className="p-4 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] truncate">{usr.fullName || usr.username}</p>
                            <p className="text-xs font-mono text-[#8c897f] truncate">{usr.email}</p>
                          </div>
                          <span className={`shrink-0 px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                            usr.role === 'Super Admin'
                              ? 'bg-[#dfb15b]/20 text-[#a0741c] dark:text-[#dfb15b]'
                              : 'bg-[#ece8de] dark:bg-[#1e2326] text-[#5e5d56] dark:text-[#c7c5bc]'
                          }`}>
                            {usr.role}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            {usr.accessState || 'Active Access'}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] text-[#8c897f]">
                            {usr.mfaVerified ? 'MFA: Verified TOTP' : 'MFA: Pending'}
                          </span>
                        </div>
                        {!isProtected && isSuperAdmin && (
                          <div className="space-y-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                            <div className="flex items-center gap-2">
                              <select
                                value={draftRole}
                                onChange={(e) => setUserRoleDrafts({ ...userRoleDrafts, [usr.id]: e.target.value as UserRole })}
                                className="flex-1 px-2.5 py-1.5 bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                              >
                                <option value="No platform role">No platform role</option>
                                <option value="Platform Admin">Platform Admin</option>
                                <option value="Developer">Developer</option>
                                <option value="Support Staff">Support Staff</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => void updateUserRole(usr.id, draftRole)}
                                className="px-3 py-1.5 rounded-lg bg-[#dfb15b] text-[#171714] text-xs font-mono font-bold"
                              >
                                Save Role
                              </button>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingUser(usr);
                                  setEditUserFullName(usr.fullName || usr.username || '');
                                  setEditUserRoleDraft(draftRole);
                                  setEditUserModalOpen(true);
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#282d30] text-xs font-mono font-medium flex items-center gap-1"
                              >
                                <Edit3 size={12} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void revokeUserAccess(usr.id, usr.accessState === 'Revoked')}
                                className="px-2.5 py-1.5 rounded-lg bg-[#f6f4ee] dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#282d30] text-xs font-mono font-medium"
                              >
                                {usr.accessState === 'Revoked' ? 'Restore Access' : 'Revoke Access'}
                              </button>
                              {!usr.hasOrgRecords && (usr.canPermanentlyDelete ?? true) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const expectedPhrase = `DELETE ${usr.email}`;
                                    const entered = window.prompt(
                                      `Permanent Supabase Auth deletion cannot be undone.\nType "${expectedPhrase}" to permanently delete ${usr.email}:`,
                                    );
                                    if (entered === expectedPhrase) {
                                      void deleteUser(usr.id, usr.email, entered);
                                    } else if (entered !== null) {
                                      showToast('Deletion cancelled: confirmation phrase did not match.');
                                    }
                                  }}
                                  className="px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-900/50 text-xs font-mono text-rose-600 dark:text-rose-400"
                                >
                                  Delete User
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Team Accounts Directory Table (Desktop & Scrollable) */}
                <div className="hidden md:block bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                        <th className="p-3.5">USER IDENTITY</th>
                        <th className="p-3.5">ACTIVITY</th>
                        <th className="p-3.5">ROLES & ORGANIZATIONS</th>
                        <th className="p-3.5">VERIFICATION & MFA</th>
                        <th className="p-3.5">ACCESS & ROLE ASSIGNMENT</th>
                        <th className="p-3.5">GOVERNANCE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                      {filteredTeamUsers.map((usr) => {
                        const username = usr.username || usr.email.split('@')[0];
                        const createdFormatted = usr.createdFormatted || usr.createdAt;
                        const lastLogin = usr.lastLogin || 'Never signed in';
                        const isProtected = Boolean(usr.isSuperAdmin || usr.role === 'Super Admin');
                        const draftRole = userRoleDrafts[usr.id] ?? (
                          ['Platform Admin', 'Developer', 'Support Staff'].includes(usr.role)
                            ? usr.role
                            : 'No platform role'
                        );

                        return (
                          <tr key={usr.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                            {/* USER IDENTITY */}
                            <td className="p-3.5 space-y-1 align-top">
                              <span className="font-bold text-[#171714] dark:text-[#f5f4f0] block text-xs font-mono">
                                {username}
                              </span>
                              <span className="text-[11px] text-[#8c897f] font-mono block">
                                {usr.email}
                              </span>
                              <div className="flex items-center gap-1.5 pt-0.5">
                                <span className="text-[10px] text-[#8c897f] font-mono">
                                  ID: {usr.id.substring(0, 8)}...
                                </span>
                                {usr.accountType === 'Test Artifact' ? (
                                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                                    Test Artifact
                                  </span>
                                ) : (
                                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                                    Verified Account
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* ACTIVITY */}
                            <td className="p-3.5 font-mono text-[11px] space-y-0.5 align-top">
                              <div>
                                <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">Created: </span>
                                <span className="text-[#5e5d56] dark:text-[#8e908f]">{createdFormatted}</span>
                              </div>
                              <div>
                                <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">Last login: </span>
                                <span className="text-[#5e5d56] dark:text-[#8e908f]">{lastLogin}</span>
                              </div>
                            </td>

                            {/* ROLES & ORGANIZATIONS */}
                            <td className="p-3.5 space-y-1 align-top">
                              {usr.role === 'Super Admin' ? (
                                <span className="inline-block px-2.5 py-1 rounded bg-[#dfb15b]/20 text-[#a0741c] dark:text-[#dfb15b] border border-[#dfb15b]/40 font-mono text-[10px] font-bold">
                                  Global Super Admin
                                </span>
                              ) : usr.role === 'Platform Admin' ? (
                                <span className="inline-block px-2.5 py-1 rounded bg-[#e8e4d8] dark:bg-[#1e2326] text-[#5e5d56] dark:text-[#c7c5bc] border border-[#dfdbcf] dark:border-[#2f3539] font-mono text-[10px] font-bold">
                                  Platform Admin
                                </span>
                              ) : usr.orgName || usr.hasOrgRecords ? (
                                <div className="space-y-0.5">
                                  <span className="text-[11px] text-[#8c897f] font-mono block">No platform role</span>
                                  <span className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0] block">
                                    {usr.orgName || 'Code Sparks'} <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-normal">(active)</span>
                                  </span>
                                  <span className="text-[11px] text-[#5e5d56] dark:text-[#8e908f] font-mono block">Organization Owner</span>
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#8c897f] font-mono block">No platform role</span>
                              )}
                            </td>

                            {/* VERIFICATION & MFA */}
                            <td className="p-3.5 space-y-1 align-top">
                              <div className="flex flex-wrap gap-1">
                                {usr.emailConfirmed === false ? (
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-semibold">
                                    Email Unconfirmed
                                  </span>
                                ) : (
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
                                    Email Confirmed
                                  </span>
                                )}

                                {usr.mfaStatus === 'No Factor Enrolled' ? (
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-semibold">
                                    MFA: No Factor Enrolled
                                  </span>
                                ) : (
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
                                    MFA: Verified TOTP (1)
                                  </span>
                                )}

                                {usr.sessionStatus ? (
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#dfb15b]/20 text-[#a0741c] dark:text-[#dfb15b] border border-[#dfb15b]/40 font-semibold block">
                                    {usr.sessionStatus}
                                  </span>
                                ) : null}
                              </div>
                              <span className="text-[10px] text-[#8c897f] font-mono block pt-0.5">
                                {usr.inviteStatus || `Invited ${usr.createdAt}`}
                              </span>
                            </td>

                            {/* ACCESS & ROLE ASSIGNMENT */}
                            <td className="p-3.5 space-y-2 align-top">
                              {isProtected ? (
                                <span className="inline-block px-2.5 py-1 rounded bg-[#dfb15b]/20 text-[#a0741c] dark:text-[#dfb15b] border border-[#dfb15b]/40 font-mono text-[10px] font-bold">
                                  Protected Owner
                                </span>
                              ) : (
                                <>
                                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                    usr.accessState === 'Pending Verification' 
                                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                                      : usr.accessState === 'Revoked'
                                      ? 'bg-rose-500/10 text-rose-600 border border-rose-500/30'
                                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                                  }`}>
                                    {usr.accessState || 'Active Access'}
                                  </span>

                                  <div className="flex items-center gap-1.5 pt-0.5">
                                    <select
                                      disabled={!isSuperAdmin}
                                      value={draftRole}
                                      onChange={(e) => setUserRoleDrafts({ ...userRoleDrafts, [usr.id]: e.target.value as UserRole })}
                                      className="px-2 py-1 bg-white dark:bg-[#141719] border border-[#dfdbcf] dark:border-[#262a2d] rounded text-[11px] font-mono text-[#171714] dark:text-[#f5f4f0]"
                                    >
                                      <option value="No platform role">No platform role</option>
                                      <option value="Platform Admin">Platform Admin</option>
                                      <option value="Developer">Developer</option>
                                      <option value="Support Staff">Support Staff</option>
                                    </select>
                                    {isSuperAdmin && (
                                      <button
                                        onClick={() => void updateUserRole(usr.id, draftRole)}
                                        className="px-2.5 py-1 rounded bg-white dark:bg-[#1a1f23] hover:bg-[#ece8de] dark:hover:bg-[#252b30] border border-[#dfdbcf] dark:border-[#282d30] text-[11px] font-mono font-bold text-[#171714] dark:text-[#f5f4f0]"
                                      >
                                        Save
                                      </button>
                                    )}
                                  </div>

                                  {usr.accessState === 'Pending Verification' && (
                                    <span className="text-[10px] text-[#8c897f] font-mono block">
                                      Confirm email before assigning role
                                    </span>
                                  )}
                                </>
                              )}
                            </td>

                            {/* GOVERNANCE */}
                            <td className="p-3.5 space-y-1.5 align-top">
                              {isProtected ? (
                                <span className="text-xs text-[#8c897f] font-mono">
                                  Protected Owner account
                                </span>
                              ) : (
                                <div className="space-y-1.5">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    {isSuperAdmin && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingUser(usr);
                                          setEditUserFullName(usr.fullName || username || '');
                                          setEditUserRoleDraft(draftRole);
                                          setEditUserModalOpen(true);
                                        }}
                                        className="px-2.5 py-1 rounded bg-white dark:bg-[#141719] hover:bg-[#ece8de] dark:hover:bg-[#1a1f23] border border-[#dfdbcf] dark:border-[#282d30] text-[11px] font-mono text-[#c59836] font-medium transition-colors flex items-center gap-1"
                                      >
                                        <Edit3 size={11} />
                                        <span>Edit</span>
                                      </button>
                                    )}
                                    {isSuperAdmin && (
                                      <button
                                        onClick={() => void revokeUserAccess(usr.id, usr.accessState === 'Revoked')}
                                        className="px-3 py-1 rounded bg-white dark:bg-[#141719] hover:bg-[#ece8de] dark:hover:bg-[#1a1f23] border border-[#dfdbcf] dark:border-[#282d30] text-[11px] font-mono text-[#171714] dark:text-[#f5f4f0] font-medium transition-colors"
                                      >
                                        {usr.accessState === 'Revoked' ? 'Restore Access' : 'Revoke Access'}
                                      </button>
                                    )}

                                    {isSuperAdmin && !usr.hasOrgRecords && (usr.canPermanentlyDelete ?? true) && (
                                      <button
                                        onClick={() => {
                                          const expectedPhrase = `DELETE ${usr.email}`;
                                          const entered = window.prompt(
                                            `Permanent Supabase Auth deletion cannot be undone.\nType "${expectedPhrase}" to permanently delete ${usr.email}:`,
                                          );
                                          if (entered === expectedPhrase) {
                                            void deleteUser(usr.id, usr.email, entered);
                                          } else if (entered !== null) {
                                            showToast('Deletion cancelled: confirmation phrase did not match.');
                                          }
                                        }}
                                        className="px-3 py-1 rounded bg-white dark:bg-[#141719] hover:bg-rose-500/10 border border-rose-300 dark:border-rose-900/50 text-[11px] font-mono text-rose-600 dark:text-rose-400 font-medium transition-colors"
                                      >
                                        Delete User
                                      </button>
                                    )}
                                  </div>

                                  {usr.hasOrgRecords && (
                                    <p className="text-[10px] text-[#8c897f] leading-snug max-w-xs font-mono">
                                      User has organization membership records. Use 'Revoke Access / Disable' to block access while preserving client history.
                                    </p>
                                  )}
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {/* =============================================================== */}
          {/* VIEW: BLOG */}
          {/* =============================================================== */}
          {currentActiveTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    EDITORIAL PUBLICATIONS
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Engineering Articles & Whitepapers
                  </h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewBlogModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ New Article</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blogArticles.map((art) => (
                  <div key={art.id} className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#dfb15b]/10 text-[#dfb15b] font-bold">
                        {art.category}
                      </span>
                      <span className="text-xs font-mono text-[#8c897f]">{art.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">{art.title}</h3>
                    <div className="pt-2 border-t border-[#e5e2d8] dark:border-[#22262a] flex items-center justify-between text-xs font-mono text-[#8c897f]">
                      <span>Author: {art.author} · {art.date}</span>
                      {isSuperAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingBlog(art);
                              setEditBlogModalOpen(true);
                            }}
                            className="p-1 text-[#8c897f] hover:text-[#c59836]"
                            title="Edit Article"
                          >
                            <Edit3 size={12} />
                          </button>
                          <button
                            onClick={() => deleteBlogArticle(art.id)}
                            className="p-1 text-[#8c897f] hover:text-rose-500"
                            title="Delete Article"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: PORTFOLIO */}
          {/* =============================================================== */}
          {currentActiveTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    PRODUCTION DELIVERABLES
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Case Studies & Verified Deployments
                  </h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => {
                      setCsTitle('');
                      setCsClient('');
                      setCsSummary('');
                      setNewCaseStudyModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Add Case Study</span>
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {caseStudies.map((cs) => (
                  <div key={cs.id} className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#c59836] uppercase font-bold">{cs.industry} · Client: {cs.client}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">{cs.impactMetric1} {cs.impactLabel1}</span>
                        {isSuperAdmin && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingCaseStudy(cs);
                                setEditCaseStudyModalOpen(true);
                              }}
                              className="p-1 text-[#8c897f] hover:text-[#c59836]"
                              title="Edit Case Study"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              onClick={() => deleteCaseStudy(cs.id)}
                              className="p-1 text-[#8c897f] hover:text-rose-500"
                              title="Delete Case Study"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#171714] dark:text-[#f5f4f0]">{cs.title}</h3>
                    <p className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] leading-relaxed">{cs.summary}</p>
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {cs.techStack.map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] text-[10px] font-mono text-[#8c897f]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: FILES */}
          {/* =============================================================== */}
          {currentActiveTab === 'files' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    CRYPTOGRAPHIC ASSETS STORAGE
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Cloud Storage & Release Manifests
                  </h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewFileModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Upload size={14} />
                    <span>+ Upload Manifest</span>
                  </button>
                )}
              </div>

              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                      <th className="p-3.5">File Name</th>
                      <th className="p-3.5">Size & MIME</th>
                      <th className="p-3.5">SHA-256 Hash</th>
                      <th className="p-3.5 text-right">{isSuperAdmin ? 'Uploaded & Actions' : 'Uploaded'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                    {files.map((file) => (
                      <tr key={file.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                        <td className="p-3.5 font-bold text-[#171714] dark:text-[#f5f4f0]">{file.name}</td>
                        <td className="p-3.5 font-mono text-[#8c897f]">{file.size} · {file.type}</td>
                        <td className="p-3.5 font-mono text-cyan-600 dark:text-cyan-400 text-[11px] truncate max-w-xs">{file.sha256}</td>
                        <td className="p-3.5 text-right font-mono text-[#8c897f]">
                          <span>{file.uploadedAt}</span>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-1.5 mt-1">
                              <button
                                onClick={() => deleteFile(file.id)}
                                className="p-1 text-[#8c897f] hover:text-rose-500"
                                title="Delete File"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: ANALYTICS */}
          {/* =============================================================== */}
          {currentActiveTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    EXECUTIVE TELEMETRY
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Real-Time Performance & System Health
                  </h1>
                </div>

                <button
                  onClick={runDbLatencyTest}
                  className="px-3.5 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5"
                >
                  <RefreshCw size={13} />
                  <span>Run Latency Benchmark</span>
                </button>
              </div>

              {dbTestResult && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-800 dark:text-emerald-300 space-y-1">
                  <div className="font-bold">Database Health Test: PASS</div>
                  <div>Latency: {dbTestResult.latencyMs}ms · Synchronized Keys: {dbTestResult.totalKeys} · Size: {(dbTestResult.totalBytes / 1024).toFixed(1)} KB</div>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
                <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] uppercase text-[#8c897f]">LIVE DB PING</span>
                  <span className="text-3xl font-extrabold text-[#c59836] block mt-1">
                    {dbTestResult
                      ? `${dbTestResult.latencyMs}ms`
                      : workspaceTelemetry
                        ? `${workspaceTelemetry.dbLatencyMs}ms`
                        : '—'}
                  </span>
                </div>
                <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] uppercase text-[#8c897f]">TASK COMPLETION</span>
                  <span className="text-3xl font-extrabold text-emerald-600 block mt-1">
                    {workspaceTelemetry?.taskCompletionRate ?? taskCompletionRate}%
                  </span>
                </div>
                <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] uppercase text-[#8c897f]">COLLECTED REVENUE</span>
                  <span className="text-3xl font-extrabold text-purple-600 block mt-1">
                    ${totalBilledCollected.toLocaleString()}
                  </span>
                </div>
                <div className="p-5 rounded-xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm">
                  <span className="text-[10px] uppercase text-[#8c897f]">SECURITY ASSURANCE</span>
                  <span className="text-3xl font-extrabold text-emerald-600 block mt-1">
                    {currentUser?.mfaVerified ? 'AAL2' : 'AAL1'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: LEADS */}
          {/* =============================================================== */}
          {currentActiveTab === 'leads' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">
                    SALES PIPELINE
                  </span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">
                    Inbound Website Enquiries
                  </h1>
                  <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] mt-0.5">
                    Live prospective client leads submitted from public estimator and contact forms
                  </p>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewLeadModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Add New Lead</span>
                  </button>
                )}
              </div>

              {/* Automated Email Routing Banner */}
              <div className="bg-[#c59836]/10 border border-[#c59836]/30 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2.5 text-[#171714] dark:text-[#f5f4f0]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  <Mail size={15} className="text-[#c59836] shrink-0" />
                  <span>
                    <strong>Automated Gmail Routing Active:</strong> All inbound leads are automatically dispatched with complete client details to <span className="text-[#c59836] font-bold">{SUPER_ADMIN_GMAIL}</span> &amp; <span className="text-[#c59836] font-bold">{COMPANY_OFFICIAL_GMAIL}</span>.
                  </span>
                </div>
                <span className="text-[10px] text-[#8c897f] shrink-0 font-mono">
                  SLA Dispatch: Immediate
                </span>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8c897f]" />
                  <input
                    type="text"
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    placeholder="Search by client name, company, or email..."
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none focus:border-[#dfb15b]"
                  />
                </div>

                <select
                  value={leadStatusFilter}
                  onChange={(e) => setLeadStatusFilter(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:outline-none"
                >
                  <option value="All">All Statuses ({leads.length})</option>
                  <option value="New">New ({newLeadsCount})</option>
                  <option value="Contacted">Contacted ({leads.filter(l => l.status === 'Contacted').length})</option>
                  <option value="Proposal Sent">Proposal Sent ({leads.filter(l => l.status === 'Proposal Sent').length})</option>
                  <option value="Won">Won ({wonLeadsCount})</option>
                </select>
              </div>

              {/* Mobile Leads Cards (< 768px) */}
              <div className="md:hidden space-y-3">
                {filteredLeads.map((lead) => (
                  <div key={lead.id} className="p-4 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0] truncate">{lead.clientName}</p>
                        <p className="text-xs text-[#5e5d56] dark:text-[#8e908f] truncate">{lead.company} · {lead.email}</p>
                        {lead.phone && lead.phone !== 'Not provided' && (
                          <p className="text-[11px] font-mono text-[#8c897f] mt-0.5">{lead.phone}</p>
                        )}
                      </div>
                      <span className="shrink-0 text-xs font-mono font-bold text-[#c59836]">{lead.budgetRange}</span>
                    </div>
                    <div className="text-xs text-[#5e5d56] dark:text-[#b4b2aa] space-y-1">
                      <p className="font-semibold text-[#171714] dark:text-[#f5f4f0]">{lead.serviceInterested} · {lead.timeline}</p>
                      <p className="line-clamp-2">{lead.message}</p>
                    </div>
                    {isSuperAdmin ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#262a2d] text-xs font-mono font-semibold"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Proposal Sent">Proposal Sent</option>
                          <option value="Won">Won</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => resendLeadEmailNotification(lead.id)}
                            className="p-2 rounded-lg bg-[#f6f4ee] dark:bg-[#15181a] text-[#8c897f] hover:text-emerald-500"
                            aria-label="Resend lead email"
                          >
                            <Mail size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingLead(lead);
                              setEditLeadModalOpen(true);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#f6f4ee] dark:bg-[#15181a] text-xs font-mono text-[#c59836] flex items-center gap-1"
                          >
                            <Edit3 size={12} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteLead(lead.id)}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-xs font-mono text-rose-500 flex items-center gap-1"
                          >
                            <Trash2 size={12} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-[#8c897f] block">Read-only</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Leads Table */}
              <div className="hidden md:block bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                      <th className="p-3.5">Client & Organization</th>
                      <th className="p-3.5">Practice Area</th>
                      <th className="p-3.5">Budget & Timeline</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Received Date</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                        <td className="p-3.5">
                          <span className="font-bold text-[#171714] dark:text-[#f5f4f0] block text-xs">{lead.clientName}</span>
                          <span className="text-[11px] text-[#5e5d56] dark:text-[#8e908f] block">{lead.company} · {lead.email}</span>
                          {lead.phone && lead.phone !== 'Not provided' && (
                            <span className="text-[10px] font-mono text-[#8c897f] block">📞 {lead.phone}</span>
                          )}
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <span 
                              className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold"
                              title={`Emailed to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}`}
                            >
                              <Mail size={10} />
                              <span>Emailed to Super Admin &amp; Company Gmail</span>
                            </span>
                          </div>
                        </td>
                        <td className="p-3.5">
                          <span className="text-xs text-[#171714] dark:text-[#f5f4f0] block">{lead.serviceInterested}</span>
                          <p className="text-[11px] text-[#8c897f] max-w-xs truncate mt-0.5">{lead.message}</p>
                        </td>
                        <td className="p-3.5 font-mono">
                          <span className="text-[#c59836] font-bold block">{lead.budgetRange}</span>
                          <span className="text-[10px] text-[#8c897f]">{lead.timeline}</span>
                        </td>
                        <td className="p-3.5">
                          {isSuperAdmin ? (
                            <select
                              value={lead.status}
                              onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                              className="px-2 py-1 rounded bg-[#ece8de] dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#262a2d] text-[11px] font-mono font-semibold text-[#171714] dark:text-[#f5f4f0] focus:outline-none"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Proposal Sent">Proposal Sent</option>
                              <option value="Won">Won</option>
                              <option value="Archived">Archived</option>
                            </select>
                          ) : (
                            <span className="px-2 py-1 rounded bg-[#ece8de] dark:bg-[#181b1d] text-[11px] font-mono font-semibold">{lead.status}</span>
                          )}
                        </td>
                        <td className="p-3.5 font-mono text-[11px] text-[#8c897f]">{lead.submittedAt}</td>
                        <td className="p-3.5 text-right">
                          {isSuperAdmin ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => resendLeadEmailNotification(lead.id)}
                                className="p-1.5 text-[#8c897f] hover:text-emerald-500 rounded-lg hover:bg-emerald-500/10 transition-colors"
                                title={`Resend full lead details to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}`}
                              >
                                <Mail size={13} />
                              </button>
                              <a
                                href={leadEmailService.generateGmailComposeLink(lead)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 text-[#8c897f] hover:text-[#c59836] rounded-lg hover:bg-[#c59836]/10 transition-colors"
                                title="Open Pre-filled Lead in Gmail"
                              >
                                <ExternalLink size={13} />
                              </a>
                              <button
                                onClick={() => {
                                  setEditingLead(lead);
                                  setEditLeadModalOpen(true);
                                }}
                                className="p-1.5 text-[#8c897f] hover:text-[#c59836] rounded-lg hover:bg-[#c59836]/10 transition-colors"
                                title="Edit Lead Details"
                              >
                                <Edit3 size={13} />
                              </button>
                              <button
                                onClick={() => deleteLead(lead.id)}
                                className="p-1.5 text-[#8c897f] hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors"
                                title="Archive/Delete Lead"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] font-mono text-[#8c897f]">Locked</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: CLIENTS */}
          {/* =============================================================== */}
          {currentActiveTab === 'clients' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">TENANT DIRECTORY</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Client Organizations & Accounts</h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewClientModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Add Client Organization</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {clients.map((c) => (
                  <div key={c.id} className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#c59836]/15 text-[#c59836] font-bold font-mono flex items-center justify-center text-sm">
                          {c.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">{c.name}</h3>
                          <span className="text-[11px] text-[#8c897f]">{c.contactName}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold uppercase">{c.status}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a] text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-[#8c897f] block">ACTIVE PROJECTS</span>
                        <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">{c.activeProjectsCount} Project</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8c897f] block">TOTAL BILLED</span>
                        <span className="font-bold text-[#c59836]">{c.totalBilled}</span>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono text-[#8c897f] truncate">
                      Email: <strong className="text-[#171714] dark:text-[#f5f4f0]">{c.contactEmail}</strong>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button onClick={() => setActiveAdminTab('projects')} className="flex-1 py-1.5 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] hover:bg-[#e2ded2] text-xs font-mono font-medium text-[#171714] dark:text-[#f5f4f0] transition-colors text-center">
                        View Projects
                      </button>
                      <button onClick={() => setActiveAdminTab('billing')} className="flex-1 py-1.5 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-xs font-mono font-bold text-[#171714] transition-colors text-center">
                        Invoicing
                      </button>
                      {isSuperAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingClient(c);
                              setEditClientModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-[#c59836] hover:bg-[#e2ded2]"
                            title="Edit Client Account"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            onClick={() => deleteClient(c.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                            title="Delete Client Account"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: PROJECTS */}
          {/* =============================================================== */}
          {currentActiveTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">ENGINEERING RELEASES</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Active Projects & Sprint Velocity</h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewProjModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Create Project</span>
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-6 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-lg font-bold text-[#171714] dark:text-[#f5f4f0]">{proj.name}</h3>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold uppercase">{proj.status}</span>
                        </div>
                        <span className="text-xs text-[#8c897f] block mt-0.5">Client: {proj.clientOrg} · Contact: {proj.clientEmail}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-extrabold text-[#c59836] font-mono">{proj.progress}%</span>
                        <span className="text-[10px] text-[#8c897f] font-mono block">Target: {proj.targetDate}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="h-2.5 bg-[#ece8de] dark:bg-[#1a1f23] rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full transition-all duration-300" style={{ width: `${proj.progress}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8c897f]">
                        <span>Budget Allocation: {proj.budget}</span>
                        <div className="flex items-center gap-2">
                          {isSuperAdmin && (
                            <>
                              <button onClick={() => updateProjectProgress(proj.id, Math.max(0, proj.progress - 5))} className="px-2 py-0.5 rounded bg-[#ece8de] dark:bg-[#1c2022] hover:bg-[#dfdbcf]">-5%</button>
                              <button onClick={() => updateProjectProgress(proj.id, Math.min(100, proj.progress + 5))} className="px-2 py-0.5 rounded bg-[#ece8de] dark:bg-[#1c2022] hover:bg-[#dfdbcf]">+5%</button>
                              <button
                                onClick={() => {
                                  setEditingProject(proj);
                                  setEditProjectModalOpen(true);
                                }}
                                className="px-2 py-0.5 rounded bg-[#ece8de] dark:bg-[#1c2022] text-[#c59836] hover:bg-[#dfdbcf] flex items-center gap-1"
                              >
                                <Edit3 size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => deleteProject(proj.id)}
                                className="p-1 text-rose-500 hover:bg-rose-500/10 rounded"
                              >
                                <Trash2 size={12} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: TASKS */}
          {/* =============================================================== */}
          {currentActiveTab === 'tasks' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">SPRINT BOARD</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Engineering Tasks & Deliverables</h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => setNewTaskModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Add Task</span>
                  </button>
                )}
              </div>

              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-hidden shadow-sm divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                {tasks.map((task) => (
                  <div key={task.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleTaskStatus(task.id)}
                        disabled={!isSuperAdmin}
                        className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${task.status === 'DONE' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-[#8c897f]'}`}
                      >
                        {task.status === 'DONE' && <Check size={12} className="stroke-[3]" />}
                      </button>
                      <div>
                        <h4 className={`text-xs font-semibold ${task.status === 'DONE' ? 'line-through text-[#8c897f]' : 'text-[#171714] dark:text-[#f5f4f0]'}`}>{task.title}</h4>
                        <span className="text-[10px] font-mono text-[#8c897f]">Assigned to: {task.assignee} · Due: {task.dueDate} · Project: {task.project}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${task.priority === 'HIGH' ? 'bg-rose-500/10 text-rose-600 border border-rose-500/30' : 'bg-[#ece8de] dark:bg-[#1c2022] text-[#5e5d56] dark:text-[#8e908f]'}`}>
                        {task.priority}
                      </span>
                      {isSuperAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingTask(task);
                              setEditTaskModalOpen(true);
                            }}
                            className="p-1 text-[#8c897f] hover:text-[#c59836]"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-1 text-[#8c897f] hover:text-rose-500"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: ROLES & ACCESS */}
          {/* =============================================================== */}
          {currentActiveTab === 'roles' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">RBAC DIRECTORY</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Roles, Access & Permissions</h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => {
                      setNewUserFullName('');
                      setNewUserEmail('');
                      setNewUserModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Add User / Identity</span>
                  </button>
                )}
              </div>

              {/* Generate Invitation Token Form */}
              {isSuperAdmin && (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#24292d] shadow-sm space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#c59836] font-bold block">
                    Issue Single-Use Invitation Token (1-Hour Expiry)
                  </span>
                  <form onSubmit={handleSendInvite} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="Candidate or Client Email..."
                      className="flex-1 px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs text-[#171714] dark:text-[#f5f4f0] focus:outline-none"
                    />
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as any)}
                      className="px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0] focus:outline-none"
                    >
                      <option value="Platform Admin">Platform Admin</option>
                      <option value="Developer">Developer</option>
                      <option value="Support Staff">Support Staff</option>
                    </select>
                    <button type="submit" className="px-4 py-2 bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono rounded-lg shadow-sm">
                      Send Supabase Invite
                    </button>
                  </form>
                </div>
              )}

              {/* Active & Historical Invitations */}
              {invitations.length > 0 && (
                <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                  <div className="px-4 py-3 border-b border-[#e5e2d8] dark:border-[#22262a] flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#8c897f] font-bold">
                      Platform Invitations ({invitations.length})
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                        <th className="p-3">Email</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Expires</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                      {invitations.map((inv) => (
                        <tr key={inv.id}>
                          <td className="p-3 font-mono">{inv.email}</td>
                          <td className="p-3 font-mono">{inv.role}</td>
                          <td className="p-3 font-mono uppercase text-[10px]">{inv.status}</td>
                          <td className="p-3 font-mono text-[11px] text-[#8c897f]">{inv.expiresAt}</td>
                          <td className="p-3 text-right">
                            {isSuperAdmin && (
                              <div className="flex items-center justify-end gap-2">
                                {(inv.status === 'pending' || inv.status === 'expired') && (
                                  <button
                                    type="button"
                                    onClick={() => void resendInvitation(inv.id)}
                                    className="px-2 py-1 rounded bg-[#ece8de] dark:bg-[#181b1d] text-[11px] font-mono hover:text-[#c59836]"
                                  >
                                    Resend
                                  </button>
                                )}
                                {inv.status === 'pending' && (
                                  <button
                                    type="button"
                                    onClick={() => void revokeInvitation(inv.id)}
                                    className="px-2 py-1 rounded bg-rose-500/10 text-rose-500 text-[11px] font-mono"
                                  >
                                    Revoke
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {/* Mobile Roles Cards (< 768px) */}
              <div className="md:hidden space-y-3">
                {users.map((usr) => {
                  const assignableRole = (['Platform Admin', 'Developer', 'Support Staff'].includes(usr.role)
                    ? usr.role
                    : 'No platform role') as UserRole;
                  return (
                    <div key={usr.id} className="p-4 rounded-2xl bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] shadow-sm space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-bold text-[#171714] dark:text-[#f5f4f0] block text-sm truncate">{usr.fullName}</span>
                          <span className="text-xs text-[#8c897f] font-mono block truncate">{usr.email}</span>
                        </div>
                        <span className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${usr.role === 'Super Admin' ? 'bg-[#c59836]/20 text-[#a0741c] dark:text-[#dfb15b] border border-[#c59836]/40' : 'bg-[#ece8de] dark:bg-[#1c2022] text-[#5e5d56] dark:text-[#8e908f]'}`}>
                          {usr.role}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8c897f]">
                        <span>{usr.orgName || 'Global Platform'}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{usr.mfaVerified ? 'AAL2 Verified' : 'Standard'}</span>
                      </div>
                      {isSuperAdmin && !usr.isSuperAdmin && usr.role !== 'Super Admin' && (
                        <div className="space-y-2 pt-2 border-t border-[#e5e2d8] dark:border-[#22262a]">
                          <select
                            value={assignableRole}
                            onChange={(e) => void updateUserRole(usr.id, e.target.value as any)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#262a2d] text-xs font-mono"
                          >
                            <option value="No platform role">No platform role</option>
                            <option value="Platform Admin">Platform Admin</option>
                            <option value="Developer">Developer</option>
                            <option value="Support Staff">Support Staff</option>
                          </select>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingUser(usr);
                                setEditUserFullName(usr.fullName);
                                setEditUserRoleDraft(assignableRole);
                                setEditUserModalOpen(true);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] text-xs font-mono text-[#c59836] flex items-center gap-1"
                            >
                              <Edit3 size={12} />
                              <span>Edit User &amp; Role</span>
                            </button>
                            {!usr.hasOrgRecords && (usr.canPermanentlyDelete ?? true) && (
                              <button
                                type="button"
                                onClick={() => {
                                  const expectedPhrase = `DELETE ${usr.email}`;
                                  const entered = window.prompt(
                                    `Type "${expectedPhrase}" to permanently delete ${usr.email}:`,
                                  );
                                  if (entered === expectedPhrase) {
                                    void deleteUser(usr.id, usr.email, entered);
                                  }
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-xs font-mono text-rose-500 flex items-center gap-1"
                              >
                                <Trash2 size={12} />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Users Directory Table */}
              <div className="hidden md:block bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full min-w-[640px] text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                      <th className="p-3.5">User Identity</th>
                      <th className="p-3.5">Assigned Role</th>
                      <th className="p-3.5">Organization</th>
                      <th className="p-3.5">MFA Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                    {users.map((usr) => (
                      <tr key={usr.id} className="hover:bg-[#fcfbf8] dark:hover:bg-[#141719] transition-colors">
                        <td className="p-3.5">
                          <span className="font-bold text-[#171714] dark:text-[#f5f4f0] block">{usr.fullName}</span>
                          <span className="text-[11px] text-[#8c897f] font-mono">{usr.email}</span>
                        </td>
                        <td className="p-3.5">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${usr.role === 'Super Admin' ? 'bg-[#c59836]/20 text-[#a0741c] dark:text-[#dfb15b] border border-[#c59836]/40' : 'bg-[#ece8de] dark:bg-[#1c2022] text-[#5e5d56] dark:text-[#8e908f]'}`}>
                            {usr.role}
                          </span>
                        </td>
                        <td className="p-3.5 text-[#5e5d56] dark:text-[#8e908f] font-mono text-xs">{usr.orgName || 'Global Platform'}</td>
                        <td className="p-3.5 font-mono"><span className="text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">{usr.mfaVerified ? 'AAL2 Verified' : 'Standard'}</span></td>
                        <td className="p-3.5 text-right">
                          {isSuperAdmin && !usr.isSuperAdmin && usr.role !== 'Super Admin' ? (
                            <div className="flex items-center justify-end gap-2">
                              <select
                                value={
                                  ['Platform Admin', 'Developer', 'Support Staff'].includes(usr.role)
                                    ? usr.role
                                    : 'No platform role'
                                }
                                onChange={(e) => void updateUserRole(usr.id, e.target.value as any)}
                                className="px-2 py-1 rounded bg-[#ece8de] dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#262a2d] text-[11px] font-mono"
                              >
                                <option value="No platform role">No platform role</option>
                                <option value="Platform Admin">Platform Admin</option>
                                <option value="Developer">Developer</option>
                                <option value="Support Staff">Support Staff</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingUser(usr);
                                  setEditUserFullName(usr.fullName);
                                  setEditUserRoleDraft(
                                    (['Platform Admin', 'Developer', 'Support Staff'].includes(usr.role)
                                      ? usr.role
                                      : 'No platform role') as UserRole,
                                  );
                                  setEditUserModalOpen(true);
                                }}
                                className="p-1 text-[#8c897f] hover:text-[#c59836] rounded"
                                title="Edit user profile & role"
                              >
                                <Edit3 size={13} />
                              </button>
                              {!usr.hasOrgRecords && (usr.canPermanentlyDelete ?? true) && (
                                <button
                                  onClick={() => {
                                    const expectedPhrase = `DELETE ${usr.email}`;
                                    const entered = window.prompt(
                                      `Type "${expectedPhrase}" to permanently delete ${usr.email}:`,
                                    );
                                    if (entered === expectedPhrase) {
                                      void deleteUser(usr.id, usr.email, entered);
                                    }
                                  }}
                                  className="p-1 text-[#8c897f] hover:text-rose-500 rounded"
                                  title="Delete user identity"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          ) : (
                            <span className="text-[10px] font-mono text-[#8c897f]">Protected</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: BILLING */}
          {/* =============================================================== */}
          {currentActiveTab === 'billing' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">FINANCIAL OPERATIONS</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Commercial Invoices & Escrows</h1>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => {
                      setInvoiceClientName(clients[0]?.name || '');
                      setInvoiceAmount(5000);
                      setInvoiceService('Engineering Platform Sprint');
                      setNewInvoiceModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] text-xs font-bold font-mono shadow-sm flex items-center gap-1.5 w-fit"
                  >
                    <Plus size={14} className="stroke-[3]" />
                    <span>+ Create Invoice</span>
                  </button>
                )}
              </div>

              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#fbfaf7] dark:bg-[#141719] border-b border-[#e5e2d8] dark:border-[#22262a] text-[10px] font-mono text-[#8c897f] uppercase">
                      <th className="p-3.5">Invoice #</th>
                      <th className="p-3.5">Client Entity</th>
                      <th className="p-3.5">Service Engagement</th>
                      <th className="p-3.5">Amount</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Date & Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                    {invoices.map((inv) => (
                      <tr key={inv.id}>
                        <td className="p-3.5 font-mono font-bold text-[#c59836]">{inv.invoiceNumber}</td>
                        <td className="p-3.5 font-bold text-[#171714] dark:text-[#f5f4f0]">{inv.clientName}</td>
                        <td className="p-3.5 text-[#5e5d56] dark:text-[#8e908f]">{inv.service}</td>
                        <td className="p-3.5 font-mono font-extrabold text-[#171714] dark:text-[#f5f4f0]">${inv.amount.toLocaleString()}</td>
                        <td className="p-3.5 font-mono">
                          {isSuperAdmin ? (
                            <select
                              value={inv.status}
                              onChange={(e) => updateInvoice(inv.id, { status: e.target.value as any })}
                              className="px-2 py-0.5 rounded bg-[#ece8de] dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#262a2d] text-[10px] font-mono font-bold"
                            >
                              <option value="Paid">Paid</option>
                              <option value="Pending">Pending</option>
                              <option value="Overdue">Overdue</option>
                            </select>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase">{inv.status}</span>
                          )}
                        </td>
                        <td className="p-3.5 font-mono text-[11px] text-[#8c897f] text-right">
                          <span>{inv.date}</span>
                          {isSuperAdmin && (
                            <div className="flex items-center justify-end gap-1.5 mt-1">
                              <button
                                onClick={() => {
                                  setEditingInvoice(inv);
                                  setEditInvoiceModalOpen(true);
                                }}
                                className="p-1 text-[#8c897f] hover:text-[#c59836]"
                                title="Edit Invoice"
                              >
                                <Edit3 size={12} />
                              </button>
                              <button
                                onClick={() => deleteInvoice(inv.id)}
                                className="p-1 text-[#8c897f] hover:text-rose-500"
                                title="Delete Invoice"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: AUDIT LOG */}
          {/* =============================================================== */}
          {currentActiveTab === 'audit' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">TAMPER-PROOF LEDGER</span>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Zero-Trust Audit Trail</h1>
                </div>

                <button
                  onClick={handleExportBackup}
                  className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#181b1d] border border-[#dfddd4] dark:border-[#282d30] text-xs font-mono font-medium text-[#171714] dark:text-[#f5f4f0] hover:bg-[#ece8de] flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Export Backup (.json)</span>
                </button>
              </div>

              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl overflow-hidden shadow-sm divide-y divide-[#e5e2d8] dark:divide-[#22262a]">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-4 space-y-1 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Terminal size={13} className="text-[#c59836]" />
                        <span className="font-bold text-[#171714] dark:text-[#f5f4f0]">{log.action}</span>
                      </div>
                      <span className="text-[10px] text-[#8c897f]">{log.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-[#5e5d56] dark:text-[#8e908f]">{log.details}</p>
                    <div className="text-[10px] text-[#8c897f]">
                      Actor: {log.actorEmail} ({log.actorRole}) · Gateway: {log.ipAddress}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: SETTINGS */}
          {/* =============================================================== */}
          {currentActiveTab === 'settings' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f] block">CONFIGURATION</span>
                <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight">Platform Settings</h1>
              </div>

              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company Name</label>
                    <input
                      type="text"
                      value={settings.companyName}
                      onChange={(e) => updateSettings({ ...settings, companyName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Tagline</label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={(e) => updateSettings({ ...settings, tagline: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Super Admin Invariant Email</label>
                    <input
                      type="text"
                      disabled
                      value={settings.superAdminEmail || (isSuperAdmin ? currentUser?.email : '') || 'Singleton DB Owner'}
                      className="w-full px-3 py-2 bg-[#ece8de] dark:bg-[#1c2022] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#8c897f]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Canonical Origin</label>
                    <input
                      type="text"
                      value={settings.canonicalOrigin}
                      onChange={(e) => updateSettings({ ...settings, canonicalOrigin: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-[#e5e2d8] dark:border-[#22262a]">
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">Settings &amp; governance synchronized with Supabase PostgreSQL.</span>
                  <button onClick={resetToDefaults} className="text-xs font-mono text-rose-500 hover:underline">
                    Reset System to Initial Defaults
                  </button>
                </div>
              </div>

              {/* Security & Password Management Section */}
              <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-6 shadow-sm space-y-4">
                <div className="pb-3 border-b border-[#e5e2d8] dark:border-[#22262a]">
                  <div className="flex items-center gap-2">
                    <Lock size={16} className="text-[#c59836]" />
                    <h2 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Security & Account Password</h2>
                  </div>
                  <p className="text-xs text-[#8c897f] mt-0.5">
                    Update your workspace access password. Changes are immediately encrypted and committed directly to Supabase Auth.
                  </p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">
                      Logged-in Identity
                    </label>
                    <input
                      type="text"
                      disabled
                      value={currentUser?.email || settings.superAdminEmail}
                      className="w-full px-3 py-2 bg-[#ece8de] dark:bg-[#1c2022] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs font-mono text-[#8c897f]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">
                        New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={settingsNewPassword}
                        onChange={(e) => setSettingsNewPassword(e.target.value)}
                        placeholder="Min. 8 characters"
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">
                        Confirm New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={settingsConfirmPassword}
                        onChange={(e) => setSettingsConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        className="w-full px-3 py-2 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#262a2d] rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  {settingsPasswordMsg && (
                    <div className={`p-3 rounded-lg text-xs font-mono flex items-center gap-2 ${
                      settingsPasswordMsg.includes('success') 
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-rose-500/10 border border-rose-500/30 text-rose-500'
                    }`}>
                      <ShieldCheck size={14} className="shrink-0" />
                      <span>{settingsPasswordMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={settingsPasswordLoading}
                    className="px-4 py-2 bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs rounded-lg font-mono transition-all disabled:opacity-50"
                  >
                    {settingsPasswordLoading ? 'Updating Password in Supabase...' : 'Save New Password'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* VIEW: NOTIFICATIONS */}
          {/* =============================================================== */}
          {currentActiveTab === 'notifications' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5e2d8] dark:border-[#22262a]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8c897f]">SYSTEM & AUDIT TELEMETRY</span>
                    {unreadNotifsCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#c59836]/20 text-[#c59836] border border-[#c59836]/30">
                        {unreadNotifsCount} UNREAD
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-black text-[#171714] dark:text-[#f5f4f0] tracking-tight mt-1">Notifications & System Alerts</h1>
                </div>

                <div className="flex items-center gap-2">
                  {unreadNotifsCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="px-3.5 py-1.5 rounded-lg bg-[#c59836]/15 hover:bg-[#c59836]/25 border border-[#c59836]/40 text-[#c59836] dark:text-[#f2c777] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <CheckCircle2 size={13} />
                      <span>Mark all as read</span>
                    </button>
                  )}
                  {isSuperAdmin && notifications.length > 0 && (
                    <button
                      onClick={clearAllNotifications}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 size={13} />
                      <span>Clear all</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] p-3 rounded-xl shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#8c897f] flex items-center gap-1">
                    <Filter size={12} /> Status:
                  </span>
                  {(['All', 'Unread', 'Read'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setNotifFilter(filter)}
                      className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
                        notifFilter === filter
                          ? 'bg-[#c59836] text-[#080909]'
                          : 'bg-[#f6f4ee] dark:bg-[#15181a] text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#8c897f]">Category:</span>
                  <select
                    value={notifCategory}
                    onChange={(e) => setNotifCategory(e.target.value)}
                    className="px-3 py-1 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono text-[#171714] dark:text-[#f5f4f0]"
                  >
                    <option value="All">All Categories</option>
                    <option value="SYSTEM">System</option>
                    <option value="PROJECT">Project</option>
                    <option value="BILLING">Billing</option>
                    <option value="SUPPORT">Support</option>
                    <option value="SECURITY">Security</option>
                  </select>
                </div>
              </div>

              {/* Notifications List */}
              <div className="space-y-3">
                {filteredNotifs.length === 0 ? (
                  <div className="bg-white dark:bg-[#101212] border border-[#e5e2d8] dark:border-[#22262a] rounded-2xl p-12 text-center shadow-sm">
                    <Bell size={36} className="mx-auto text-[#8c897f] opacity-40 mb-3" />
                    <p className="text-sm font-bold text-[#171714] dark:text-[#f5f4f0]">No notifications found</p>
                    <p className="text-xs text-[#8c897f] font-mono mt-1">
                      {notifFilter === 'Unread' ? 'You are completely caught up! No unread notifications.' : 'No alerts match the selected criteria.'}
                    </p>
                  </div>
                ) : (
                  filteredNotifs.map((notif) => {
                    const typeColor = 
                      notif.type === 'SECURITY' ? 'text-rose-500 bg-rose-500/10 border-rose-500/30' :
                      notif.type === 'BILLING' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' :
                      notif.type === 'PROJECT' ? 'text-blue-500 bg-blue-500/10 border-blue-500/30' :
                      notif.type === 'SUPPORT' ? 'text-amber-500 bg-amber-500/10 border-amber-500/30' :
                      'text-[#c59836] bg-[#c59836]/10 border-[#c59836]/30';

                    return (
                      <div
                        key={notif.id}
                        className={`group p-4 rounded-xl border transition-all ${
                          notif.isRead
                            ? 'bg-white/70 dark:bg-[#101212]/70 border-[#e5e2d8] dark:border-[#202428] opacity-85 hover:opacity-100'
                            : 'bg-white dark:bg-[#141719] border-[#c59836]/50 dark:border-[#c59836]/50 shadow-sm'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${notif.isRead ? 'bg-[#8c897f]/30' : 'bg-[#c59836] animate-pulse'}`} />
                            
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${typeColor}`}>
                                  {notif.type}
                                </span>
                                <h3 className={`text-sm font-bold ${notif.isRead ? 'text-[#5e5d56] dark:text-[#8e908f]' : 'text-[#171714] dark:text-[#f5f4f0]'}`}>
                                  {notif.title}
                                </h3>
                              </div>

                              <p className="text-xs text-[#5e5d56] dark:text-[#a0a2a1] leading-relaxed">
                                {notif.description}
                              </p>

                              <div className="flex items-center gap-4 pt-1">
                                <span className="text-[10px] font-mono text-[#8c897f] flex items-center gap-1">
                                  <Clock size={11} /> {notif.timestamp}
                                </span>

                                {notif.actionTab && (
                                  <button
                                    onClick={() => {
                                      if (!notif.isRead) markNotificationRead(notif.id);
                                      if (notif.actionTab) setActiveAdminTab(notif.actionTab);
                                    }}
                                    className="text-[11px] font-mono font-medium text-[#c59836] hover:underline flex items-center gap-1"
                                  >
                                    <span>View in {notif.actionTab}</span>
                                    <ChevronRight size={11} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-2">
                            {!notif.isRead && (
                              <button
                                onClick={() => markNotificationRead(notif.id)}
                                title="Mark as read"
                                className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#ece8de] dark:bg-[#1e2225] text-[#5e5d56] dark:text-[#8e908f] hover:text-[#171714] dark:hover:text-[#f5f4f0] transition-colors"
                              >
                                Mark read
                              </button>
                            )}
                            {isSuperAdmin && (
                              <button
                                onClick={() => deleteNotification(notif.id)}
                                title="Delete notification"
                                className="p-1 rounded text-[#8c897f] hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

        </main>

      </div>

      {/* =============================================================== */}
      {/* MODAL: NEW SALES LEAD */}
      {/* =============================================================== */}
      {newLeadModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Inbox size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Log Inbound Sales Lead</h3>
              </div>
              <button onClick={() => setNewLeadModalOpen(false)} className="text-[#8c897f] hover:text-[#171714]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newLeadName}
                    onChange={(e) => setNewLeadName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={newLeadEmail}
                    onChange={(e) => setNewLeadEmail(e.target.value)}
                    placeholder="client@company.in"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={newLeadPhone}
                    onChange={(e) => setNewLeadPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={newLeadCompany}
                    onChange={(e) => setNewLeadCompany(e.target.value)}
                    placeholder="Enterprise / Startup Name"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Service / Capability</label>
                  <input
                    type="text"
                    value={newLeadService}
                    onChange={(e) => setNewLeadService(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Budget Range</label>
                  <input
                    type="text"
                    value={newLeadBudget}
                    onChange={(e) => setNewLeadBudget(e.target.value)}
                    placeholder="₹3,00,000 / $5,000"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Target Timeline</label>
                  <input
                    type="text"
                    value={newLeadTimeline}
                    onChange={(e) => setNewLeadTimeline(e.target.value)}
                    placeholder="Within 4 Weeks"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Scope Notes / Message</label>
                <textarea
                  rows={2}
                  value={newLeadMessage}
                  onChange={(e) => setNewLeadMessage(e.target.value)}
                  placeholder="Project requirements and milestones..."
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewLeadModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SUPPORT TICKET */}
      {newTicketModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <HelpCircle size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Open SLA Support Ticket</h3>
              </div>
              <button onClick={() => setNewTicketModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Subject / Incident Summary *</label>
                <input
                  type="text"
                  required
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="e.g. Cloud CDN Cache Invalidation Request"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Organization</label>
                  <input
                    type="text"
                    value={ticketOrg}
                    onChange={(e) => setTicketOrg(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Priority Level</label>
                  <select
                    value={ticketPriority}
                    onChange={(e) => setTicketPriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="P1 - Critical">P1 - Critical (&lt; 1hr SLA)</option>
                    <option value="P2 - High">P2 - High (&lt; 4hr SLA)</option>
                    <option value="P3 - Standard">P3 - Standard (&lt; 24hr SLA)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewTicketModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Ticket</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW SERVICE */}
      {newServiceModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Specialized Service</h3>
              </div>
              <button onClick={() => setNewServiceModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateService} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={serviceTitle}
                  onChange={(e) => setServiceTitle(e.target.value)}
                  placeholder="e.g. Distributed Event-Driven Microservices"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Web Applications">Web Applications</option>
                    <option value="Enterprise Architecture">Enterprise Architecture</option>
                    <option value="AI / Agents">AI / Agents</option>
                    <option value="Cloud & DevSecOps">Cloud & DevSecOps</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Starting Price</label>
                  <input
                    type="text"
                    value={servicePrice}
                    onChange={(e) => setServicePrice(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewServiceModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Publish Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW CLIENT ORGANIZATION */}
      {newClientModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Client Organization</h3>
              </div>
              <button onClick={() => setNewClientModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateClient} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Organization Name *</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Apex Maritime Corp"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Contact Person</label>
                  <input
                    type="text"
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="Marcus Sterling"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="m.sterling@apex.com"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewClientModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Client</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW PROJECT */}
      {newProjModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <FolderGit2 size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Create Engineering Project</h3>
              </div>
              <button onClick={() => setNewProjModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Project Name *</label>
                <input
                  type="text"
                  required
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  placeholder="e.g. Telehealth Cloud Escrow"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Organization *</label>
                  <input
                    type="text"
                    required
                    value={projOrg}
                    onChange={(e) => setProjOrg(e.target.value)}
                    placeholder="BioSync Health"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Budget Allocation</label>
                  <input
                    type="text"
                    value={projBudget}
                    onChange={(e) => setProjBudget(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewProjModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT SALES LEAD */}
      {/* =============================================================== */}
      {editLeadModalOpen && editingLead && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Inbox size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Sales Lead</h3>
              </div>
              <button onClick={() => setEditLeadModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateLead(editingLead.id, editingLead);
              setEditLeadModalOpen(false);
            }} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    value={editingLead.clientName}
                    onChange={(e) => setEditingLead({ ...editingLead, clientName: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={editingLead.email}
                    onChange={(e) => setEditingLead({ ...editingLead, email: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={editingLead.phone || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company</label>
                  <input
                    type="text"
                    value={editingLead.company}
                    onChange={(e) => setEditingLead({ ...editingLead, company: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Practice Area / Service</label>
                  <input
                    type="text"
                    value={editingLead.serviceInterested}
                    onChange={(e) => setEditingLead({ ...editingLead, serviceInterested: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Pipeline Status</label>
                  <select
                    value={editingLead.status}
                    onChange={(e) => setEditingLead({ ...editingLead, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Won">Won</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Budget Allocation</label>
                  <input
                    type="text"
                    value={editingLead.budgetRange}
                    onChange={(e) => setEditingLead({ ...editingLead, budgetRange: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Sprint Timeline</label>
                  <input
                    type="text"
                    value={editingLead.timeline || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, timeline: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Inquiry Notes / SOW</label>
                <textarea
                  rows={2}
                  value={editingLead.message || ''}
                  onChange={(e) => setEditingLead({ ...editingLead, message: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditLeadModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Update Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT CLIENT ACCOUNT */}
      {/* =============================================================== */}
      {editClientModalOpen && editingClient && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Client Organization</h3>
              </div>
              <button onClick={() => setEditClientModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateClient(editingClient.id, editingClient);
              setEditClientModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Organization Name</label>
                <input
                  type="text"
                  required
                  value={editingClient.name}
                  onChange={(e) => setEditingClient({ ...editingClient, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={editingClient.contactName}
                    onChange={(e) => setEditingClient({ ...editingClient, contactName: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Contact Email</label>
                  <input
                    type="email"
                    required
                    value={editingClient.contactEmail}
                    onChange={(e) => setEditingClient({ ...editingClient, contactEmail: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status</label>
                  <select
                    value={editingClient.status}
                    onChange={(e) => setEditingClient({ ...editingClient, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Active">Active</option>
                    <option value="Verified">Verified</option>
                    <option value="Pending SLA">Pending SLA</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Total Billed</label>
                  <input
                    type="text"
                    value={editingClient.totalBilled}
                    onChange={(e) => setEditingClient({ ...editingClient, totalBilled: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditClientModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Update Client</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT PROJECT */}
      {/* =============================================================== */}
      {editProjectModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <FolderGit2 size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Project Parameters</h3>
              </div>
              <button onClick={() => setEditProjectModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateProject(editingProject.id, editingProject);
              setEditProjectModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  value={editingProject.name}
                  onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Organization</label>
                  <input
                    type="text"
                    value={editingProject.clientOrg}
                    onChange={(e) => setEditingProject({ ...editingProject, clientOrg: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Completion Progress (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={editingProject.progress}
                    onChange={(e) => setEditingProject({ ...editingProject, progress: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Lifecycle Status</label>
                  <select
                    value={editingProject.status}
                    onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="BLOCKED">BLOCKED</option>
                    <option value="CODE_FREEZE">CODE_FREEZE</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Target Delivery Date</label>
                  <input
                    type="text"
                    value={editingProject.targetDate}
                    onChange={(e) => setEditingProject({ ...editingProject, targetDate: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditProjectModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW SPRINT TASK */}
      {/* =============================================================== */}
      {newTaskModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <CheckSquare size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Sprint Deliverable</h3>
              </div>
              <button onClick={() => setNewTaskModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Implement Webhook Replay Protection"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Assignee</label>
                  <input
                    type="text"
                    value={taskAssignee}
                    onChange={(e) => setTaskAssignee(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Target Project</label>
                <input
                  type="text"
                  value={taskProject}
                  onChange={(e) => setTaskProject(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewTaskModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT SPRINT TASK */}
      {/* =============================================================== */}
      {editTaskModalOpen && editingTask && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <CheckSquare size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Task Deliverable</h3>
              </div>
              <button onClick={() => setEditTaskModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateTask(editingTask.id, editingTask);
              setEditTaskModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Assignee</label>
                  <input
                    type="text"
                    value={editingTask.assignee}
                    onChange={(e) => setEditingTask({ ...editingTask, assignee: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Priority</label>
                  <select
                    value={editingTask.priority}
                    onChange={(e) => setEditingTask({ ...editingTask, priority: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status</label>
                  <select
                    value={editingTask.status}
                    onChange={(e) => setEditingTask({ ...editingTask, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="TODO">TODO</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="DONE">DONE</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Due Date</label>
                  <input
                    type="text"
                    value={editingTask.dueDate}
                    onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditTaskModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Update Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT SUPPORT TICKET */}
      {/* =============================================================== */}
      {editTicketModalOpen && editingTicket && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <HelpCircle size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Ticket: {editingTicket.ticketCode}</h3>
              </div>
              <button onClick={() => setEditTicketModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateSupportTicket(editingTicket.id, editingTicket);
              setEditTicketModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={editingTicket.subject}
                  onChange={(e) => setEditingTicket({ ...editingTicket, subject: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Priority</label>
                  <select
                    value={editingTicket.priority}
                    onChange={(e) => setEditingTicket({ ...editingTicket, priority: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="P1 - Critical">P1 - Critical</option>
                    <option value="P2 - High">P2 - High</option>
                    <option value="P3 - Standard">P3 - Standard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status</label>
                  <select
                    value={editingTicket.status}
                    onChange={(e) => setEditingTicket({ ...editingTicket, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Escalated">Escalated</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditTicketModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Ticket</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW INVOICE */}
      {/* =============================================================== */}
      {newInvoiceModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Issue Platform Invoice</h3>
              </div>
              <button onClick={() => setNewInvoiceModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addInvoice({
                invoiceNumber: `TCT-INV-${Math.floor(1000 + Math.random() * 9000)}`,
                clientName: invoiceClientName,
                service: invoiceService,
                amount: Number(invoiceAmount),
                status: 'Pending',
                date: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })
              });
              setNewInvoiceModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Entity *</label>
                <input
                  type="text"
                  required
                  value={invoiceClientName}
                  onChange={(e) => setInvoiceClientName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Service Engagement *</label>
                <input
                  type="text"
                  required
                  value={invoiceService}
                  onChange={(e) => setInvoiceService(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Amount ($ USD) *</label>
                <input
                  type="number"
                  required
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewInvoiceModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Issue Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT INVOICE */}
      {/* =============================================================== */}
      {editInvoiceModalOpen && editingInvoice && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Invoice: {editingInvoice.invoiceNumber}</h3>
              </div>
              <button onClick={() => setEditInvoiceModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateInvoice(editingInvoice.id, editingInvoice);
              setEditInvoiceModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Entity</label>
                <input
                  type="text"
                  required
                  value={editingInvoice.clientName}
                  onChange={(e) => setEditingInvoice({ ...editingInvoice, clientName: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Service Engagement</label>
                <input
                  type="text"
                  required
                  value={editingInvoice.service}
                  onChange={(e) => setEditingInvoice({ ...editingInvoice, service: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Amount ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={editingInvoice.amount}
                    onChange={(e) => setEditingInvoice({ ...editingInvoice, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Settlement Status</label>
                  <select
                    value={editingInvoice.status}
                    onChange={(e) => setEditingInvoice({ ...editingInvoice, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditInvoiceModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Update Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW BLOG ARTICLE */}
      {/* =============================================================== */}
      {newBlogModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Publish Engineering Article</h3>
              </div>
              <button onClick={() => setNewBlogModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateBlog} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Article Headline *</label>
                <input
                  type="text"
                  required
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  placeholder="e.g. Scaling Event-Driven Microservices to 1M RPS"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="System Architecture">System Architecture</option>
                    <option value="Distributed Consensus">Distributed Consensus</option>
                    <option value="AI / Inference">AI / Inference</option>
                    <option value="Cloud Security">Cloud Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Author</label>
                  <input
                    type="text"
                    value={blogAuthor}
                    onChange={(e) => setBlogAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewBlogModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT BLOG ARTICLE */}
      {/* =============================================================== */}
      {editBlogModalOpen && editingBlog && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Engineering Article</h3>
              </div>
              <button onClick={() => setEditBlogModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateBlogArticle(editingBlog.id, editingBlog);
              setEditBlogModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Headline</label>
                <input
                  type="text"
                  required
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <input
                    type="text"
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Read Time</label>
                  <input
                    type="text"
                    value={editingBlog.readTime}
                    onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditBlogModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Update Article</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT SERVICE */}
      {/* =============================================================== */}
      {editServiceModalOpen && editingService && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Service: {editingService.title}</h3>
              </div>
              <button onClick={() => setEditServiceModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateService(editingService.id, editingService);
              setEditServiceModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <input
                    type="text"
                    value={editingService.category}
                    onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Starting Price</label>
                  <input
                    type="text"
                    value={editingService.startingPrice}
                    onChange={(e) => setEditingService({ ...editingService, startingPrice: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingService.shortDesc}
                  onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditServiceModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW CASE STUDY */}
      {/* =============================================================== */}
      {newCaseStudyModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Production Case Study</h3>
              </div>
              <button onClick={() => setNewCaseStudyModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addCaseStudy({
                title: csTitle,
                client: csClient,
                industry: csIndustry,
                projectType: csProjectType,
                imageUrl: csImageUrl || 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
                liveUrl: csLiveUrl || 'https://demo.thecodexthrill.com',
                summary: csSummary,
                impactMetric1: csMetric1,
                impactLabel1: csLabel1,
                impactMetric2: '99.99%',
                impactLabel2: 'SLA Uptime',
                techStack: csTechStack.split(',').map(s => s.trim()).filter(Boolean),
                challenge: 'Enterprise architecture requirements for high throughput and zero latency.',
                solution: 'Architected high-throughput microservices pipeline with zero downtime.',
                isFeatured: true
              });
              setNewCaseStudyModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={csTitle}
                  onChange={(e) => setCsTitle(e.target.value)}
                  placeholder="e.g. Distributed Order Matching Engine"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Entity *</label>
                  <input
                    type="text"
                    required
                    value={csClient}
                    onChange={(e) => setCsClient(e.target.value)}
                    placeholder="e.g. FinTech Global"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Project Category *</label>
                  <select
                    value={csProjectType}
                    onChange={(e) => setCsProjectType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Web Platform">Web Platform</option>
                    <option value="Mobile App">Mobile App (iOS & Android)</option>
                    <option value="SaaS Platform">SaaS Platform</option>
                    <option value="AI Agent System">AI Agent System</option>
                    <option value="E-Commerce">E-Commerce</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Preview Image URL</label>
                  <input
                    type="url"
                    value={csImageUrl}
                    onChange={(e) => setCsImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Live Visit / Demo URL</label>
                  <input
                    type="url"
                    value={csLiveUrl}
                    onChange={(e) => setCsLiveUrl(e.target.value)}
                    placeholder="https://demo.thecodexthrill.com/..."
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Executive Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={csSummary}
                  onChange={(e) => setCsSummary(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={csTechStack}
                  onChange={(e) => setCsTechStack(e.target.value)}
                  placeholder="Next.js 15, TypeScript, PostgreSQL, Docker"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Key Metric</label>
                  <input
                    type="text"
                    value={csMetric1}
                    onChange={(e) => setCsMetric1(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Metric Label</label>
                  <input
                    type="text"
                    value={csLabel1}
                    onChange={(e) => setCsLabel1(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewCaseStudyModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Publish Case Study</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT CASE STUDY */}
      {/* =============================================================== */}
      {editCaseStudyModalOpen && editingCaseStudy && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Case Study</h3>
              </div>
              <button onClick={() => setEditCaseStudyModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateCaseStudy(editingCaseStudy.id, editingCaseStudy);
              setEditCaseStudyModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingCaseStudy.title}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client</label>
                  <input
                    type="text"
                    value={editingCaseStudy.client}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, client: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Project Category</label>
                  <select
                    value={editingCaseStudy.projectType || 'Web Platform'}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, projectType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Web Platform">Web Platform</option>
                    <option value="Mobile App">Mobile App (iOS & Android)</option>
                    <option value="SaaS Platform">SaaS Platform</option>
                    <option value="AI Agent System">AI Agent System</option>
                    <option value="E-Commerce">E-Commerce</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Preview Image URL</label>
                  <input
                    type="url"
                    value={editingCaseStudy.imageUrl || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Live Visit / Demo URL</label>
                  <input
                    type="url"
                    value={editingCaseStudy.liveUrl || ''}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, liveUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Summary</label>
                <textarea
                  rows={2}
                  value={editingCaseStudy.summary}
                  onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, summary: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={editingCaseStudy.techStack.join(', ')}
                  onChange={(e) => setEditingCaseStudy({ 
                    ...editingCaseStudy, 
                    techStack: e.target.value.split(',').map(s => s.trim()).filter(Boolean) 
                  })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Key Metric</label>
                  <input
                    type="text"
                    value={editingCaseStudy.impactMetric1}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, impactMetric1: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Metric Label</label>
                  <input
                    type="text"
                    value={editingCaseStudy.impactLabel1}
                    onChange={(e) => setEditingCaseStudy({ ...editingCaseStudy, impactLabel1: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditCaseStudyModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW MEGA MENU ITEM */}
      {/* =============================================================== */}
      {newMenuItemModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Mega Menu Link</h3>
              </div>
              <button onClick={() => setNewMenuItemModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addMegaMenuItem(menuCatId, {
                title: menuItemTitle,
                description: menuItemDesc,
                badge: menuItemBadge,
                icon: 'Layers',
                tab: 'services'
              });
              setNewMenuItemModalOpen(false);
              setMenuItemTitle('');
              setMenuItemDesc('');
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Target Menu Category</label>
                <select
                  value={menuCatId}
                  onChange={(e) => setMenuCatId(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                >
                  <option value="services">Engineering Services</option>
                  <option value="architecture">Enterprise Architecture</option>
                  <option value="cloud">Cloud & Infrastructure</option>
                  <option value="enterprise">Security & Governance</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Link Title *</label>
                <input
                  type="text"
                  required
                  value={menuItemTitle}
                  onChange={(e) => setMenuItemTitle(e.target.value)}
                  placeholder="e.g. Distributed Event Streams"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Short Description</label>
                <input
                  type="text"
                  value={menuItemDesc}
                  onChange={(e) => setMenuItemDesc(e.target.value)}
                  placeholder="Kafka, Flink, and Event-Driven Pipelines"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status Badge (optional)</label>
                <input
                  type="text"
                  value={menuItemBadge}
                  onChange={(e) => setMenuItemBadge(e.target.value)}
                  placeholder="New / Live / Beta"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewMenuItemModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Add Link</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT MEGA MENU ITEM */}
      {/* =============================================================== */}
      {editMenuItemModalOpen && editingMenuItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Mega Menu Link</h3>
              </div>
              <button onClick={() => setEditMenuItemModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateMegaMenuItem(editingMenuItem.category, editingMenuItem.id, {
                title: editingMenuItem.title,
                description: editingMenuItem.description,
                badge: editingMenuItem.badge,
                tab: editingMenuItem.tab
              });
              setEditMenuItemModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingMenuItem.title}
                  onChange={(e) => setEditingMenuItem({ ...editingMenuItem, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Description</label>
                <input
                  type="text"
                  value={editingMenuItem.description}
                  onChange={(e) => setEditingMenuItem({ ...editingMenuItem, description: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Badge</label>
                  <input
                    type="text"
                    value={editingMenuItem.badge || ''}
                    onChange={(e) => setEditingMenuItem({ ...editingMenuItem, badge: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Target Tab</label>
                  <input
                    type="text"
                    value={editingMenuItem.tab}
                    onChange={(e) => setEditingMenuItem({ ...editingMenuItem, tab: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditMenuItemModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Link</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW ARCHITECTURE PILLAR */}
      {/* =============================================================== */}
      {newPillarModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Engineering Pillar</h3>
              </div>
              <button onClick={() => setNewPillarModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addPillar({
                title: pillarTitle,
                desc: pillarDesc,
                iconName: pillarIcon
              });
              setNewPillarModalOpen(false);
              setPillarTitle('');
              setPillarDesc('');
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Pillar Title *</label>
                <input
                  type="text"
                  required
                  value={pillarTitle}
                  onChange={(e) => setPillarTitle(e.target.value)}
                  placeholder="e.g. Distributed Consensus Engine"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Icon Representation</label>
                <select
                  value={pillarIcon}
                  onChange={(e) => setPillarIcon(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                >
                  <option value="ShieldCheck">ShieldCheck</option>
                  <option value="Terminal">Terminal</option>
                  <option value="Cpu">Cpu</option>
                  <option value="Layers">Layers</option>
                  <option value="Server">Server</option>
                  <option value="FileCheck">FileCheck</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Architectural Specification *</label>
                <textarea
                  rows={2}
                  required
                  value={pillarDesc}
                  onChange={(e) => setPillarDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewPillarModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Pillar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT ARCHITECTURE PILLAR */}
      {/* =============================================================== */}
      {editPillarModalOpen && editingPillar && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Engineering Pillar</h3>
              </div>
              <button onClick={() => setEditPillarModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updatePillar(editingPillar.id, editingPillar);
              setEditPillarModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingPillar.title}
                  onChange={(e) => setEditingPillar({ ...editingPillar, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Icon</label>
                <select
                  value={editingPillar.iconName}
                  onChange={(e) => setEditingPillar({ ...editingPillar, iconName: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                >
                  <option value="ShieldCheck">ShieldCheck</option>
                  <option value="Terminal">Terminal</option>
                  <option value="Cpu">Cpu</option>
                  <option value="Layers">Layers</option>
                  <option value="Server">Server</option>
                  <option value="FileCheck">FileCheck</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingPillar.desc}
                  onChange={(e) => setEditingPillar({ ...editingPillar, desc: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditPillarModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Pillar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW LEADERSHIP MEMBER */}
      {/* =============================================================== */}
      {newLeaderModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Executive / Director</h3>
              </div>
              <button onClick={() => setNewLeaderModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addLeadershipMember({
                name: leaderName,
                role: leaderRole,
                email: leaderEmail,
                bio: leaderBio,
                badge: 'Leadership'
              });
              setNewLeaderModalOpen(false);
              setLeaderName('');
              setLeaderRole('');
              setLeaderEmail('');
              setLeaderBio('');
            }} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Corporate Title *</label>
                  <input
                    type="text"
                    required
                    value={leaderRole}
                    onChange={(e) => setLeaderRole(e.target.value)}
                    placeholder="Chief Architect"
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Contact Email</label>
                <input
                  type="email"
                  value={leaderEmail}
                  onChange={(e) => setLeaderEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Executive Biography</label>
                <textarea
                  rows={2}
                  value={leaderBio}
                  onChange={(e) => setLeaderBio(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewLeaderModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Add Member</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT LEADERSHIP MEMBER */}
      {/* =============================================================== */}
      {editLeaderModalOpen && editingLeader && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Executive Profile</h3>
              </div>
              <button onClick={() => setEditLeaderModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateLeadershipMember(editingLeader.id, editingLeader);
              setEditLeaderModalOpen(false);
            }} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editingLeader.name}
                    onChange={(e) => setEditingLeader({ ...editingLeader, name: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Corporate Title</label>
                  <input
                    type="text"
                    required
                    value={editingLeader.role}
                    onChange={(e) => setEditingLeader({ ...editingLeader, role: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email</label>
                <input
                  type="email"
                  value={editingLeader.email}
                  onChange={(e) => setEditingLeader({ ...editingLeader, email: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Biography</label>
                <textarea
                  rows={2}
                  value={editingLeader.bio}
                  onChange={(e) => setEditingLeader({ ...editingLeader, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditLeaderModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW TECH STACK ITEM */}
      {/* =============================================================== */}
      {newTechModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Register Technology Item</h3>
              </div>
              <button onClick={() => setNewTechModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addTechItem({
                name: techName,
                category: techCategory,
                level: techLevel,
                icon: 'Terminal',
                featuredInHero: true
              });
              setNewTechModalOpen(false);
              setTechName('');
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Technology Name *</label>
                <input
                  type="text"
                  required
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  placeholder="e.g. Apache Kafka"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <select
                    value={techCategory}
                    onChange={(e) => setTechCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="Security">Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Production Level</label>
                  <input
                    type="text"
                    value={techLevel}
                    onChange={(e) => setTechLevel(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewTechModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Register Tech</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT TECH STACK ITEM */}
      {/* =============================================================== */}
      {editTechModalOpen && editingTech && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Technology</h3>
              </div>
              <button onClick={() => setEditTechModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateTechItem(editingTech.id, editingTech);
              setEditTechModalOpen(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={editingTech.name}
                  onChange={(e) => setEditingTech({ ...editingTech, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Category</label>
                  <select
                    value={editingTech.category}
                    onChange={(e) => setEditingTech({ ...editingTech, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="Security">Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Level</label>
                  <input
                    type="text"
                    value={editingTech.level}
                    onChange={(e) => setEditingTech({ ...editingTech, level: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditTechModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW TESTIMONIAL */}
      {/* =============================================================== */}
      {newTestimonialModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Client Testimonial</h3>
              </div>
              <button onClick={() => setNewTestimonialModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              addTestimonial({
                clientName: testClientName,
                role: 'Executive Partner',
                company: testCompany,
                review: testReview,
                rating: Number(testRating),
                avatar: testClientName.substring(0, 2).toUpperCase(),
                projectType: 'Enterprise Architecture'
              });
              setNewTestimonialModalOpen(false);
              setTestClientName('');
              setTestCompany('');
              setTestReview('');
            }} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={testClientName}
                    onChange={(e) => setTestClientName(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company / Org *</label>
                  <input
                    type="text"
                    required
                    value={testCompany}
                    onChange={(e) => setTestCompany(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Review / Quote *</label>
                <textarea
                  rows={2}
                  required
                  value={testReview}
                  onChange={(e) => setTestReview(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Rating (1 to 5 Stars)</label>
                <select
                  value={testRating}
                  onChange={(e) => setTestRating(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewTestimonialModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Publish Review</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT TESTIMONIAL */}
      {/* =============================================================== */}
      {editTestimonialModalOpen && editingTestimonial && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Testimonial</h3>
              </div>
              <button onClick={() => setEditTestimonialModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              updateTestimonial(editingTestimonial.id, editingTestimonial);
              setEditTestimonialModalOpen(false);
            }} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    value={editingTestimonial.clientName}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, clientName: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Company</label>
                  <input
                    type="text"
                    required
                    value={editingTestimonial.company}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, company: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Review</label>
                <textarea
                  rows={2}
                  value={editingTestimonial.review}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, review: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditTestimonialModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW USER IDENTITY */}
      {/* =============================================================== */}
      {newUserModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Create User Identity</h3>
              </div>
              <button onClick={() => setNewUserModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={async (e) => {
              e.preventDefault();
              const ok = await createInvitation(newUserEmail, newUserRole);
              if (ok) {
                setNewUserModalOpen(false);
                setNewUserFullName('');
                setNewUserEmail('');
              }
            }} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Candidate Name (Optional)</label>
                <input
                  type="text"
                  value={newUserFullName}
                  onChange={(e) => setNewUserFullName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="alex.r@thecodexthrill.com"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Platform Role Permission</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                >
                  <option value="Platform Admin">Platform Admin</option>
                  <option value="Developer">Developer</option>
                  <option value="Support Staff">Support Staff</option>
                </select>
              </div>

              <div className="p-3 bg-[#f6f4ee] dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs text-[#5e5d56] dark:text-[#b4b2aa] flex items-start gap-2">
                <KeyRound size={16} className="text-[#c59836] shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  <strong>User Self-Service Password Setup:</strong> Admins do not configure passwords for members. A cryptographically signed invitation will be dispatched to this email so the user can securely configure their own private credentials.
                </p>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewUserModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Send Invitation</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT TEAM MEMBER / USER PROFILE & ROLE */}
      {/* =============================================================== */}
      {editUserModalOpen && editingUser && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Team Member &amp; Role</h3>
              </div>
              <button type="button" onClick={() => setEditUserModalOpen(false)} className="text-[#8c897f]" aria-label="Close modal"><X size={16} /></button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editingUser) return;
                if (editUserFullName.trim() && editUserFullName.trim() !== editingUser.fullName) {
                  await updateUserProfile(editingUser.id, editUserFullName.trim());
                }
                const currentAssignable = (['Platform Admin', 'Developer', 'Support Staff'].includes(editingUser.role)
                  ? editingUser.role
                  : 'No platform role') as UserRole;
                if (!editingUser.isSuperAdmin && editingUser.role !== 'Super Admin' && editUserRoleDraft !== currentAssignable) {
                  await updateUserRole(editingUser.id, editUserRoleDraft);
                }
                setEditUserModalOpen(false);
                setEditingUser(null);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={editUserFullName}
                  onChange={(e) => setEditUserFullName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Email Identity (Read-Only Auth Key)</label>
                <input
                  type="email"
                  disabled
                  value={editingUser.email}
                  className="w-full px-3 py-2 bg-[#ece8de]/70 dark:bg-[#15181a] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono opacity-80"
                />
              </div>
              {!editingUser.isSuperAdmin && editingUser.role !== 'Super Admin' && (
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Assigned Platform Role</label>
                  <select
                    value={editUserRoleDraft}
                    onChange={(e) => setEditUserRoleDraft(e.target.value as UserRole)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="No platform role">No platform role</option>
                    <option value="Platform Admin">Platform Admin</option>
                    <option value="Developer">Developer</option>
                    <option value="Support Staff">Support Staff</option>
                  </select>
                </div>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setEditUserModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Member Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW FILE MANIFEST */}
      {/* =============================================================== */}
      {newFileModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Upload size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Register Asset / Manifest</h3>
              </div>
              <button onClick={() => setNewFileModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateFile} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">File Name *</label>
                <input
                  type="text"
                  required
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="e.g. enterprise-audit-v2.json"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">File Size</label>
                <input
                  type="text"
                  value={fileSize}
                  onChange={(e) => setFileSize(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewFileModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Upload Manifest</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: NEW HERO SLIDE (Screenshot 2 CMS) */}
      {/* =============================================================== */}
      {newSlideModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Add Hero Slide</h3>
              </div>
              <button onClick={() => setNewSlideModalOpen(false)} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateSlide} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Slide Title / Primary Label *</label>
                <input
                  type="text"
                  required
                  value={slideTitle}
                  onChange={(e) => setSlideTitle(e.target.value)}
                  placeholder="e.g. TheCodexThrill Engineering Studio"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Subtitle / Descriptor</label>
                <input
                  type="text"
                  value={slideSubtitle}
                  onChange={(e) => setSlideSubtitle(e.target.value)}
                  placeholder="e.g. High-Concurrency Distributed Architecture"
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Order</label>
                  <input
                    type="number"
                    value={slideOrder}
                    onChange={(e) => setSlideOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status</label>
                  <select
                    value={slideStatus}
                    onChange={(e) => setSlideStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Media / Image Asset URL</label>
                <input
                  type="text"
                  value={slideMediaUrl}
                  onChange={(e) => setSlideMediaUrl(e.target.value)}
                  placeholder="e.g. /brand/thecodexthrill-banner.jpg or https://..."
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setNewSlideModalOpen(false)} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Create Slide</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* MODAL: EDIT HERO SLIDE (Screenshot 2 CMS) */}
      {/* =============================================================== */}
      {editSlideModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="my-auto max-h-[90dvh] overflow-y-auto bg-[#f6f4ee] dark:bg-[#121517] border border-[#e5e2d8] dark:border-[#24292d] rounded-2xl p-5 sm:p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e2d8] dark:border-[#24292d]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#c59836]" />
                <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Edit Hero Slide</h3>
              </div>
              <button onClick={() => { setEditSlideModalOpen(false); setEditingSlide(null); }} className="text-[#8c897f]"><X size={16} /></button>
            </div>

            <form onSubmit={handleUpdateSlide} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Slide Title / Primary Label *</label>
                <input
                  type="text"
                  required
                  value={editingSlide.title}
                  onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Subtitle / Descriptor</label>
                <input
                  type="text"
                  value={editingSlide.subtitle}
                  onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Order</label>
                  <input
                    type="number"
                    value={editingSlide.order}
                    onChange={(e) => setEditingSlide({ ...editingSlide, order: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Status</label>
                  <select
                    value={editingSlide.status}
                    onChange={(e) => setEditingSlide({ ...editingSlide, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#8c897f] mb-1">Media / Image Asset URL</label>
                <input
                  type="text"
                  value={editingSlide.mediaUrl}
                  onChange={(e) => setEditingSlide({ ...editingSlide, mediaUrl: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-[#181b1d] border border-[#dfdbcf] dark:border-[#282d30] rounded-lg text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => { setEditSlideModalOpen(false); setEditingSlide(null); }} className="px-4 py-2 rounded-lg bg-[#ece8de] dark:bg-[#181b1d] text-xs font-mono text-[#5e5d56]">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#dfb15b] hover:bg-[#cf9e42] text-[#171714] font-bold text-xs font-mono">Save Slide Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

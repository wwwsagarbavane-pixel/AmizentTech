import { 
  LmsUser, 
  LmsCourse, 
  LmsEnrollment, 
  LmsCertificate, 
  LmsLiveClass, 
  LmsAssessment, 
  LmsAssignment, 
  LmsOrganization, 
  LmsDepartment,
  LmsNotification,
  LmsRole,
  LmsLearningPath,
  LmsCalendarEvent,
  LmsAchievement,
  LmsDiscussion,
  LmsUserProfileData,
  LmsUserSettingsData,
  LmsWhatsAppGroup,
  LmsAdminActivity,
  LmsBatch,
  LmsOrder,
  LmsInvoice,
  LmsRefundRequest
} from '../types/lmsTypes';

import {
  INITIAL_USERS,
  INITIAL_COURSES,
  INITIAL_ENROLLMENTS,
  INITIAL_CERTIFICATES,
  INITIAL_LIVE_CLASSES,
  INITIAL_ASSESSMENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_ORGANIZATIONS,
  INITIAL_DEPARTMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_LEARNING_PATHS,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_DISCUSSIONS,
  INITIAL_USER_PROFILE,
  INITIAL_USER_SETTINGS,
  INITIAL_WHATSAPP_GROUPS,
  INITIAL_ADMIN_ACTIVITIES,
  INITIAL_BATCHES,
  INITIAL_ORDERS,
  INITIAL_INVOICES,
  INITIAL_REFUNDS
} from '../data/mockLmsData';

const STORAGE_KEYS = {
  CURRENT_USER: 'amizent_lms_current_user',
  USERS: 'amizent_lms_users',
  COURSES: 'amizent_lms_courses_v4',
  ENROLLMENTS: 'amizent_lms_enrollments',
  CERTIFICATES: 'amizent_lms_certificates',
  LIVE_CLASSES: 'amizent_lms_live_classes',
  ASSESSMENTS: 'amizent_lms_assessments',
  ASSIGNMENTS: 'amizent_lms_assignments',
  ORGANIZATIONS: 'amizent_lms_organizations',
  DEPARTMENTS: 'amizent_lms_departments',
  NOTIFICATIONS: 'amizent_lms_notifications',
  LEARNING_PATHS: 'amizent_lms_learning_paths',
  CALENDAR_EVENTS: 'amizent_lms_calendar_events',
  ACHIEVEMENTS: 'amizent_lms_achievements',
  DISCUSSIONS: 'amizent_lms_discussions',
  USER_PROFILE: 'amizent_lms_user_profile',
  USER_SETTINGS: 'amizent_lms_user_settings',
  THEME: 'amizent_lms_theme',
  WHATSAPP_GROUPS: 'amizent_lms_whatsapp_groups',
  ADMIN_ACTIVITIES: 'amizent_lms_admin_activities',
  SEMINAR_BOOKINGS: 'amizent_lms_seminar_bookings',
  BATCHES: 'amizent_lms_batches',
  ORDERS: 'amizent_lms_orders',
  INVOICES: 'amizent_lms_invoices',
  REFUNDS: 'amizent_lms_refunds'
};

function safeGet<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage write error', e);
  }
}

export const LmsStorage = {
  // Current Active User
  getCurrentUser(): LmsUser | null {
    return safeGet<LmsUser | null>(STORAGE_KEYS.CURRENT_USER, null);
  },

  setCurrentUser(user: LmsUser | null): void {
    safeSet(STORAGE_KEYS.CURRENT_USER, user);
  },

  // Users List
  getUsers(): LmsUser[] {
    return safeGet<LmsUser[]>(STORAGE_KEYS.USERS, INITIAL_USERS);
  },

  addUser(newUser: LmsUser): void {
    const users = this.getUsers();
    users.push(newUser);
    safeSet(STORAGE_KEYS.USERS, users);
  },

  updateUser(updatedUser: LmsUser): void {
    const users = this.getUsers().map(u => u.id === updatedUser.id ? updatedUser : u);
    safeSet(STORAGE_KEYS.USERS, users);
    const current = this.getCurrentUser();
    if (current?.id === updatedUser.id) {
      this.setCurrentUser(updatedUser);
    }
  },

  // Courses
  getCourses(): LmsCourse[] {
    return safeGet<LmsCourse[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
  },

  addCourse(newCourse: LmsCourse): void {
    const courses = this.getCourses();
    courses.unshift(newCourse);
    safeSet(STORAGE_KEYS.COURSES, courses);
  },

  getCourseById(courseId: string): LmsCourse | undefined {
    return this.getCourses().find(c => c.id === courseId);
  },

  updateCourse(updatedCourse: LmsCourse): void {
    const courses = this.getCourses().map(c => c.id === updatedCourse.id ? updatedCourse : c);
    safeSet(STORAGE_KEYS.COURSES, courses);
  },

  deleteCourse(courseId: string): void {
    const courses = this.getCourses().filter(c => c.id !== courseId);
    safeSet(STORAGE_KEYS.COURSES, courses);
  },

  toggleCoursePublish(courseId: string): LmsCourse | undefined {
    const courses = this.getCourses();
    const course = courses.find(c => c.id === courseId);
    if (course) {
      course.status = course.status === 'published' ? 'draft' : 'published';
      safeSet(STORAGE_KEYS.COURSES, courses);
    }
    return course;
  },

  // Enrollments
  getEnrollments(): LmsEnrollment[] {
    return safeGet<LmsEnrollment[]>(STORAGE_KEYS.ENROLLMENTS, INITIAL_ENROLLMENTS);
  },

  getUserEnrollments(userId: string): LmsEnrollment[] {
    return this.getEnrollments().filter(e => e.userId === userId);
  },

  enrollUserInCourse(userId: string, courseId: string): LmsEnrollment {
    const enrollments = this.getEnrollments();
    const existing = enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (existing) return existing;

    const newEnr: LmsEnrollment = {
      id: `enr_${Date.now()}`,
      userId,
      courseId,
      progressPercent: 0,
      status: 'in_progress',
      enrolledAt: new Date().toISOString().split('T')[0],
      lastAccessedAt: new Date().toISOString().split('T')[0],
      completedLessonIds: []
    };

    enrollments.push(newEnr);
    safeSet(STORAGE_KEYS.ENROLLMENTS, enrollments);

    // Update user's enrolledCourseIds
    const user = this.getUsers().find(u => u.id === userId);
    if (user && !user.enrolledCourseIds.includes(courseId)) {
      user.enrolledCourseIds.push(courseId);
      this.updateUser(user);
    }

    return newEnr;
  },

  updateLessonProgress(userId: string, courseId: string, lessonId: string): LmsEnrollment | null {
    const enrollments = this.getEnrollments();
    const enr = enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (!enr) return null;

    if (!enr.completedLessonIds.includes(lessonId)) {
      enr.completedLessonIds.push(lessonId);
    }

    const course = this.getCourseById(courseId);
    if (course) {
      const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      enr.progressPercent = totalLessons > 0 
        ? Math.min(100, Math.round((enr.completedLessonIds.length / totalLessons) * 100))
        : 100;

      if (enr.progressPercent === 100) {
        enr.status = 'completed';
        // Auto issue certificate if not already issued
        if (!enr.certificateId) {
          const user = this.getCurrentUser();
          const certId = `cert_${Date.now()}`;
          const newCert: LmsCertificate = {
            id: certId,
            certificateNumber: `AMZ-2026-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
            courseId: course.id,
            courseTitle: course.title,
            category: course.category,
            recipientName: user?.name || 'Verified Learner',
            recipientEmail: user?.email || 'learner@amizent.com',
            issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            gradeScore: 98.6,
            verificationCode: `VERIFIED-AMZ-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
            instructorName: course.instructorName
          };
          this.addCertificate(newCert);
          enr.certificateId = certId;
        }
      }
    }

    enr.lastAccessedAt = new Date().toISOString().split('T')[0];
    safeSet(STORAGE_KEYS.ENROLLMENTS, enrollments);
    return enr;
  },

  // Certificates
  getCertificates(): LmsCertificate[] {
    return safeGet<LmsCertificate[]>(STORAGE_KEYS.CERTIFICATES, INITIAL_CERTIFICATES);
  },

  addCertificate(newCert: LmsCertificate): void {
    const certs = this.getCertificates();
    certs.unshift(newCert);
    safeSet(STORAGE_KEYS.CERTIFICATES, certs);
  },

  // Live Classes
  getLiveClasses(): LmsLiveClass[] {
    return safeGet<LmsLiveClass[]>(STORAGE_KEYS.LIVE_CLASSES, INITIAL_LIVE_CLASSES);
  },

  addLiveClass(newLive: LmsLiveClass): void {
    const lives = this.getLiveClasses();
    lives.unshift(newLive);
    safeSet(STORAGE_KEYS.LIVE_CLASSES, lives);
  },

  updateLiveClass(updatedLive: LmsLiveClass): void {
    const lives = this.getLiveClasses().map(l => l.id === updatedLive.id ? updatedLive : l);
    safeSet(STORAGE_KEYS.LIVE_CLASSES, lives);
  },

  deleteLiveClass(liveId: string): void {
    const lives = this.getLiveClasses().filter(l => l.id !== liveId);
    safeSet(STORAGE_KEYS.LIVE_CLASSES, lives);
  },

  // Assessments
  getAssessments(): LmsAssessment[] {
    return safeGet<LmsAssessment[]>(STORAGE_KEYS.ASSESSMENTS, INITIAL_ASSESSMENTS);
  },

  // Assignments
  getAssignments(): LmsAssignment[] {
    return safeGet<LmsAssignment[]>(STORAGE_KEYS.ASSIGNMENTS, INITIAL_ASSIGNMENTS);
  },

  submitAssignment(assignmentId: string): void {
    const assignments = this.getAssignments().map(a => {
      if (a.id === assignmentId) {
        return {
          ...a,
          status: 'submitted' as const,
          submissionDate: new Date().toISOString().split('T')[0]
        };
      }
      return a;
    });
    safeSet(STORAGE_KEYS.ASSIGNMENTS, assignments);
  },

  // Organizations & Departments
  getOrganizations(): LmsOrganization[] {
    return safeGet<LmsOrganization[]>(STORAGE_KEYS.ORGANIZATIONS, INITIAL_ORGANIZATIONS);
  },

  getDepartments(): LmsDepartment[] {
    return safeGet<LmsDepartment[]>(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  },

  addDepartment(dept: LmsDepartment): void {
    const depts = this.getDepartments();
    depts.push(dept);
    safeSet(STORAGE_KEYS.DEPARTMENTS, depts);
  },

  // Notifications
  getNotifications(): LmsNotification[] {
    return safeGet<LmsNotification[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  },

  markAllNotificationsRead(): void {
    const notifs = this.getNotifications().map(n => ({ ...n, isRead: true }));
    safeSet(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  markNotificationRead(id: string): void {
    const notifs = this.getNotifications().map(n => n.id === id ? { ...n, isRead: true } : n);
    safeSet(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  deleteNotification(id: string): void {
    const notifs = this.getNotifications().filter(n => n.id !== id);
    safeSet(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  // Learning Paths
  getLearningPaths(): LmsLearningPath[] {
    return safeGet<LmsLearningPath[]>(STORAGE_KEYS.LEARNING_PATHS, INITIAL_LEARNING_PATHS);
  },

  enrollInLearningPath(pathId: string): void {
    const paths = this.getLearningPaths().map(p => p.id === pathId ? { ...p, enrolled: true } : p);
    safeSet(STORAGE_KEYS.LEARNING_PATHS, paths);
  },

  // Calendar Events
  getCalendarEvents(): LmsCalendarEvent[] {
    return safeGet<LmsCalendarEvent[]>(STORAGE_KEYS.CALENDAR_EVENTS, INITIAL_CALENDAR_EVENTS);
  },

  addCalendarEvent(event: LmsCalendarEvent): void {
    const events = this.getCalendarEvents();
    events.push(event);
    safeSet(STORAGE_KEYS.CALENDAR_EVENTS, events);
  },

  deleteCalendarEvent(eventId: string): void {
    const events = this.getCalendarEvents().filter(e => e.id !== eventId);
    safeSet(STORAGE_KEYS.CALENDAR_EVENTS, events);
  },

  // Achievements
  getAchievements(): LmsAchievement[] {
    return safeGet<LmsAchievement[]>(STORAGE_KEYS.ACHIEVEMENTS, INITIAL_ACHIEVEMENTS);
  },

  // Discussions
  getDiscussions(): LmsDiscussion[] {
    return safeGet<LmsDiscussion[]>(STORAGE_KEYS.DISCUSSIONS, INITIAL_DISCUSSIONS);
  },

  addDiscussion(discussion: LmsDiscussion): void {
    const discussions = [discussion, ...this.getDiscussions()];
    safeSet(STORAGE_KEYS.DISCUSSIONS, discussions);
  },

  addReplyToDiscussion(discussionId: string, reply: { authorName: string; authorAvatar: string; createdDate: string; content: string; likesCount: number }): void {
    const discussions = this.getDiscussions().map(d => {
      if (d.id === discussionId) {
        return {
          ...d,
          repliesCount: d.repliesCount + 1,
          replies: [...d.replies, { ...reply, id: `rep_${Date.now()}` }]
        };
      }
      return d;
    });
    safeSet(STORAGE_KEYS.DISCUSSIONS, discussions);
  },

  toggleLikeDiscussion(discussionId: string): void {
    const discussions = this.getDiscussions().map(d => {
      if (d.id === discussionId) {
        return { ...d, likesCount: d.likesCount + 1 };
      }
      return d;
    });
    safeSet(STORAGE_KEYS.DISCUSSIONS, discussions);
  },

  toggleFollowDiscussion(discussionId: string): void {
    const discussions = this.getDiscussions().map(d => {
      if (d.id === discussionId) {
        return { ...d, isFollowing: !d.isFollowing };
      }
      return d;
    });
    safeSet(STORAGE_KEYS.DISCUSSIONS, discussions);
  },

  // User Profile
  getUserProfile(): LmsUserProfileData {
    return safeGet<LmsUserProfileData>(STORAGE_KEYS.USER_PROFILE, INITIAL_USER_PROFILE);
  },

  updateUserProfile(profile: LmsUserProfileData): void {
    safeSet(STORAGE_KEYS.USER_PROFILE, profile);
  },

  // User Settings
  getUserSettings(): LmsUserSettingsData {
    return safeGet<LmsUserSettingsData>(STORAGE_KEYS.USER_SETTINGS, INITIAL_USER_SETTINGS);
  },

  updateUserSettings(settings: LmsUserSettingsData): void {
    safeSet(STORAGE_KEYS.USER_SETTINGS, settings);
  },

  addSupportTicket(ticket: { subject: string; category: string; description: string }): void {
    const settings = this.getUserSettings();
    const newTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticket.subject,
      category: ticket.category,
      description: ticket.description,
      status: 'open' as const,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    settings.supportTickets = [newTicket, ...(settings.supportTickets || [])];
    this.updateUserSettings(settings);
  },

  // WhatsApp Groups
  getWhatsAppGroups(): LmsWhatsAppGroup[] {
    return safeGet<LmsWhatsAppGroup[]>(STORAGE_KEYS.WHATSAPP_GROUPS, INITIAL_WHATSAPP_GROUPS);
  },

  addWhatsAppGroup(group: LmsWhatsAppGroup): void {
    const groups = this.getWhatsAppGroups();
    groups.unshift(group);
    safeSet(STORAGE_KEYS.WHATSAPP_GROUPS, groups);
  },

  updateWhatsAppGroup(updatedGroup: LmsWhatsAppGroup): void {
    const groups = this.getWhatsAppGroups().map(g => g.id === updatedGroup.id ? updatedGroup : g);
    safeSet(STORAGE_KEYS.WHATSAPP_GROUPS, groups);
  },

  deleteWhatsAppGroup(groupId: string): void {
    const groups = this.getWhatsAppGroups().filter(g => g.id !== groupId);
    safeSet(STORAGE_KEYS.WHATSAPP_GROUPS, groups);
  },

  getWhatsAppGroupsByCourseId(courseId: string): LmsWhatsAppGroup[] {
    return this.getWhatsAppGroups().filter(g => g.courseId === courseId && g.status === 'active');
  },

  // Students & Course Enrollment Management
  getStudents(): LmsUser[] {
    return this.getUsers().filter(u => u.role === 'individual_learner' || u.role === 'corporate_learner');
  },

  updateStudentStatus(userId: string, status: 'active' | 'inactive'): void {
    const user = this.getUsers().find(u => u.id === userId);
    if (user) {
      user.status = status;
      this.updateUser(user);
    }
  },

  unenrollUserFromCourse(userId: string, courseId: string): void {
    const enrollments = this.getEnrollments().filter(e => !(e.userId === userId && e.courseId === courseId));
    safeSet(STORAGE_KEYS.ENROLLMENTS, enrollments);

    const user = this.getUsers().find(u => u.id === userId);
    if (user) {
      user.enrolledCourseIds = user.enrolledCourseIds.filter(id => id !== courseId);
      this.updateUser(user);
    }
  },

  // Admin Activity Log
  getAdminActivities(): LmsAdminActivity[] {
    return safeGet<LmsAdminActivity[]>(STORAGE_KEYS.ADMIN_ACTIVITIES, INITIAL_ADMIN_ACTIVITIES);
  },

  addAdminActivity(activity: LmsAdminActivity): void {
    const activities = this.getAdminActivities();
    activities.unshift(activity);
    safeSet(STORAGE_KEYS.ADMIN_ACTIVITIES, activities);
  },

  // Seminar & Webinar Bookings
  getScheduledSeminars(): any[] {
    return safeGet<any[]>(STORAGE_KEYS.SEMINAR_BOOKINGS, []);
  },

  addScheduledSeminar(booking: {
    courseId: string;
    courseTitle: string;
    studentName: string;
    email: string;
    phone: string;
    sessionType: 'webinar' | 'seminar';
    scheduledSlot: string;
    customDate?: string;
    customTime?: string;
    notes?: string;
  }): any {
    const seminars = this.getScheduledSeminars();
    const newBooking = {
      ...booking,
      id: `sem_${Date.now()}`,
      createdAt: 'Just now',
      status: 'confirmed'
    };
    seminars.unshift(newBooking);
    safeSet(STORAGE_KEYS.SEMINAR_BOOKINGS, seminars);

    this.addAdminActivity({
      id: `act_${Date.now()}`,
      type: 'student_enrolled',
      title: 'New Seminar / Webinar Scheduled',
      description: `${newBooking.studentName} scheduled a ${newBooking.sessionType === 'webinar' ? 'Live Webinar' : 'Technical Seminar'} for "${newBooking.courseTitle}" (${newBooking.scheduledSlot}).`,
      timestamp: 'Just now',
      adminName: 'Admissions Desk'
    });

    return newBooking;
  },

  // Theme: Always 'light' to strictly match AmIzent blue frosted glass specification
  getTheme(): 'light' | 'dark' {
    return 'light';
  },

  setTheme(_theme: 'light' | 'dark'): void {
    safeSet(STORAGE_KEYS.THEME, 'light');
  },

  // ==========================================
  // Batches, Orders, Invoices & Refunds (Backend PRD Alignment)
  // ==========================================

  // Batches
  getBatches(): LmsBatch[] {
    return safeGet<LmsBatch[]>(STORAGE_KEYS.BATCHES, INITIAL_BATCHES);
  },

  getBatchesByCourseId(courseId: string): LmsBatch[] {
    const batches = this.getBatches();
    return batches.filter(b => b.courseId === courseId);
  },

  // Orders
  getOrders(): LmsOrder[] {
    return safeGet<LmsOrder[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  },

  getUserOrders(userId: string): LmsOrder[] {
    const orders = this.getOrders();
    return orders.filter(o => o.userId === userId);
  },

  createOrder(orderData: Omit<LmsOrder, 'id' | 'createdAt'>): LmsOrder {
    const orders = this.getOrders();
    const newOrder: LmsOrder = {
      ...orderData,
      id: `ord_amz_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    orders.unshift(newOrder);
    safeSet(STORAGE_KEYS.ORDERS, orders);

    this.addAdminActivity({
      id: `act_${Date.now()}`,
      type: 'student_enrolled',
      title: 'New Course Order Created',
      description: `Order ${newOrder.id} (${newOrder.currency} ${newOrder.amount.toLocaleString()}) created via ${newOrder.gateway} for ${newOrder.courseTitle}.`,
      timestamp: 'Just now',
      adminName: 'Payment Gateway'
    });

    return newOrder;
  },

  updateOrderStatus(orderId: string, status: LmsOrder['status']): void {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      safeSet(STORAGE_KEYS.ORDERS, orders);
    }
  },

  // Invoices
  getInvoices(): LmsInvoice[] {
    return safeGet<LmsInvoice[]>(STORAGE_KEYS.INVOICES, INITIAL_INVOICES);
  },

  getUserInvoices(userId: string): LmsInvoice[] {
    const invoices = this.getInvoices();
    return invoices.filter(inv => inv.userId === userId);
  },

  createInvoice(data: {
    orderId: string;
    userId: string;
    studentName: string;
    studentEmail: string;
    courseTitle: string;
    amount: number;
    currency: 'INR' | 'USD';
    taxRatePercent: number;
    taxAmount: number;
  }): LmsInvoice {
    const invoices = this.getInvoices();
    const nextSeq = 101 + invoices.length;
    const invoiceNumber = `INV-2026-0${nextSeq}`;

    const newInvoice: LmsInvoice = {
      id: `inv_${Date.now()}`,
      invoiceNumber,
      orderId: data.orderId,
      userId: data.userId,
      studentName: data.studentName,
      studentEmail: data.studentEmail,
      courseTitle: data.courseTitle,
      amount: data.amount,
      currency: data.currency,
      taxRatePercent: data.taxRatePercent,
      taxAmount: data.taxAmount,
      issueDate: new Date().toISOString().split('T')[0],
      pdfUrl: `#invoice-2026-0${nextSeq}`,
      status: 'ISSUED'
    };

    invoices.unshift(newInvoice);
    safeSet(STORAGE_KEYS.INVOICES, invoices);

    // Also update order with invoiceNumber
    const orders = this.getOrders();
    const order = orders.find(o => o.id === data.orderId);
    if (order) {
      order.invoiceNumber = invoiceNumber;
      safeSet(STORAGE_KEYS.ORDERS, orders);
    }

    return newInvoice;
  },

  // Refunds
  getRefundRequests(): LmsRefundRequest[] {
    return safeGet<LmsRefundRequest[]>(STORAGE_KEYS.REFUNDS, INITIAL_REFUNDS);
  },

  getUserRefundRequests(userId: string): LmsRefundRequest[] {
    const refunds = this.getRefundRequests();
    return refunds.filter(r => r.userId === userId);
  },

  submitRefundRequest(params: {
    orderId: string;
    userId: string;
    studentName: string;
    studentEmail: string;
    courseTitle: string;
    amount: number;
    currency: 'INR' | 'USD';
    reason: string;
    progressPercent: number;
    daysSinceOrder: number;
  }): LmsRefundRequest {
    const refunds = this.getRefundRequests();
    const isEligible = params.daysSinceOrder <= 7 && params.progressPercent < 20;

    const newRefund: LmsRefundRequest = {
      id: `ref_amz_${Date.now()}`,
      orderId: params.orderId,
      userId: params.userId,
      studentName: params.studentName,
      studentEmail: params.studentEmail,
      courseTitle: params.courseTitle,
      amount: params.amount,
      currency: params.currency,
      reason: params.reason,
      eligibilityCheck: {
        daysSinceOrder: params.daysSinceOrder,
        progressPercent: params.progressPercent,
        eligible: isEligible
      },
      status: 'PENDING',
      requestedAt: new Date().toISOString()
    };

    refunds.unshift(newRefund);
    safeSet(STORAGE_KEYS.REFUNDS, refunds);

    this.addAdminActivity({
      id: `act_${Date.now()}`,
      type: 'course_updated',
      title: 'Refund Request Received',
      description: `${params.studentName} requested refund for ${params.courseTitle} (${params.currency} ${params.amount.toLocaleString()}). Eligibility: ${isEligible ? 'PASSED' : 'MANUAL REVIEW REQUIRED'}.`,
      timestamp: 'Just now',
      adminName: 'Billing Desk'
    });

    return newRefund;
  },

  approveRefund(refundId: string): void {
    const refunds = this.getRefundRequests();
    const refund = refunds.find(r => r.id === refundId);
    if (refund) {
      refund.status = 'APPROVED';
      refund.resolvedAt = new Date().toISOString();
      refund.creditNoteNumber = `CN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      safeSet(STORAGE_KEYS.REFUNDS, refunds);

      // Update order status to REFUNDED
      this.updateOrderStatus(refund.orderId, 'REFUNDED');

      // Update invoice status to REFUNDED
      const invoices = this.getInvoices();
      const invoice = invoices.find(inv => inv.orderId === refund.orderId);
      if (invoice) {
        invoice.status = 'REFUNDED';
        safeSet(STORAGE_KEYS.INVOICES, invoices);
      }

      this.addAdminActivity({
        id: `act_${Date.now()}`,
        type: 'course_updated',
        title: 'Refund Approved',
        description: `Refund for ${refund.studentName} (${refund.currency} ${refund.amount}) approved. Credit Note ${refund.creditNoteNumber} issued.`,
        timestamp: 'Just now',
        adminName: 'Finance Admin'
      });
    }
  },

  rejectRefund(refundId: string, _adminNote?: string): void {
    const refunds = this.getRefundRequests();
    const refund = refunds.find(r => r.id === refundId);
    if (refund) {
      refund.status = 'REJECTED';
      refund.resolvedAt = new Date().toISOString();
      safeSet(STORAGE_KEYS.REFUNDS, refunds);

      this.addAdminActivity({
        id: `act_${Date.now()}`,
        type: 'course_updated',
        title: 'Refund Request Declined',
        description: `Refund request for order ${refund.orderId} was declined in accordance with the 7-day / <20% completion policy.`,
        timestamp: 'Just now',
        adminName: 'Finance Admin'
      });
    }
  },

  // Coupons
  validateCoupon(code: string, amount: number, currency: 'INR' | 'USD'): {
    valid: boolean;
    discountAmount: number;
    finalAmount: number;
    message: string;
  } {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'WELCOME10') {
      const discount = Math.round(amount * 0.10);
      return {
        valid: true,
        discountAmount: discount,
        finalAmount: amount - discount,
        message: 'WELCOME10 applied: 10% Instant Discount!'
      };
    }
    if (cleanCode === 'AMZ2026') {
      const discount = currency === 'INR' ? Math.min(5000, Math.round(amount * 0.20)) : Math.min(50, Math.round(amount * 0.20));
      return {
        valid: true,
        discountAmount: discount,
        finalAmount: amount - discount,
        message: `AMZ2026 applied: ${currency === 'INR' ? '₹' : '$'}${discount.toLocaleString()} Launch Discount!`
      };
    }
    if (cleanCode === 'EARLYBIRD') {
      const discount = Math.round(amount * 0.15);
      return {
        valid: true,
        discountAmount: discount,
        finalAmount: amount - discount,
        message: 'EARLYBIRD applied: 15% Early Cohort Discount!'
      };
    }
    return {
      valid: false,
      discountAmount: 0,
      finalAmount: amount,
      message: 'Invalid or expired coupon code. Try WELCOME10 or AMZ2026.'
    };
  }
};

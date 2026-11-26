import { LmsRole } from '../types/lmsTypes';
import { ZoelLanguage, ZoelRoleGroup } from '../types/zoelTypes';

export function getRoleGroupFromLmsRole(role: LmsRole): ZoelRoleGroup {
  if (role === 'individual_learner' || role === 'corporate_learner') {
    return 'student';
  }
  return 'admin';
}

export function getRoleDisplayTitle(role: LmsRole): string {
  switch (role) {
    case 'individual_learner':
      return 'Student Companion';
    case 'corporate_learner':
      return 'Learner Companion';
    case 'instructor':
      return 'Instructor Assistant';
    case 'org_admin':
      return 'Org Admin Assistant';
    case 'org_manager':
      return 'Manager Assistant';
    case 'super_admin':
      return 'Super Admin Assistant';
    default:
      return 'LMS Companion';
  }
}

export function getWelcomeMessage(roleGroup: ZoelRoleGroup, firstName?: string): string {
  const namePart = firstName ? `, ${firstName}` : '';
  if (roleGroup === 'admin') {
    return `Hi${namePart}! I'm ZOEL AI, your AmIzent LMS Assistant. Ask me about uploading courses, adding live class links, managing students, assignments, or WhatsApp cohort links — in English, हिंदी, or Hinglish.`;
  }
  return `Hi${namePart}! I'm ZOEL AI, your AmIzent Learning Companion. Ask me about courses, submitting assignments, joining live classes, WhatsApp group access, or troubleshooting — in English, हिंदी, or Hinglish.`;
}

export interface SuggestedPrompt {
  label: string;
  prompt: string;
}

export const STUDENT_SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: 'Access my courses',
    prompt: 'How can I access my course?'
  },
  {
    label: 'Submit an assignment',
    prompt: 'How do I submit an assignment?'
  },
  {
    label: 'Find live classes',
    prompt: 'Where can I find live classes?'
  },
  {
    label: 'Join WhatsApp group',
    prompt: 'How can I join my course WhatsApp group?'
  }
];

export const ADMIN_SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: 'Upload a new course',
    prompt: 'How do I upload a new course?'
  },
  {
    label: 'Manage students',
    prompt: 'How can I manage students?'
  },
  {
    label: 'Add a live class',
    prompt: 'How do I add a live class?'
  },
  {
    label: 'Manage WhatsApp groups',
    prompt: 'How can I manage course WhatsApp groups?'
  }
];

export const PUBLIC_SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: 'Explore LMS courses',
    prompt: 'What courses and learning paths are available on AmIzent LMS?'
  },
  {
    label: 'SAP & GenAI tracks',
    prompt: 'Tell me about the SAP Joule and Generative AI training programs.'
  },
  {
    label: 'How to sign up',
    prompt: 'How do I register and log in to AmIzent LMS?'
  },
  {
    label: 'Contact & support',
    prompt: 'How can I contact AmIzent support or join a course WhatsApp group?'
  }
];

export const ZOEL_LANGUAGE_OPTIONS: { value: ZoelLanguage; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिंदी' },
  { value: 'hinglish', label: 'Hinglish' }
];

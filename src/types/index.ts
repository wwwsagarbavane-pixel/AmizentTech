export type NavPage = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'solutions' 
  | 'industries' 
  | 'learning' 
  | 'course_curriculum'
  | 'insights' 
  | 'contact'
  | 'verify'
  | 'lms';

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  deliverables: string[];
  badge?: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  businessImpact: string[];
  icon: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  industryTag: string;
  challenges: string[];
  opportunities: string[];
  proposedSolutions: string[];
  icon: string;
  badge: string;
}

export interface LearningPath {
  id: string;
  title: string;
  level: string;
  category: string;
  description: string;
  technologies: string[];
  durationWeeks: string;
  learningStages: {
    stage: string;
    details: string;
  }[];
  skillsAcquired?: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  category: 'Technology Insights' | 'AI & Innovation' | 'Learning & Development' | 'Industry Trends' | 'Digital Transformation';
  date: string;
  readTime: string;
  excerpt: string;
  bodyParagraphs: string[];
  tags: string[];
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  workEmail?: string;
  phone: string;
  courseInterested: string;
  serviceInterest?: string;
  companyName?: string;
  message: string;
}

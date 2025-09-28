// Database types for SkillenX application

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  university?: string;
  graduationYear?: number;
  fieldOfStudy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EarlyAccessUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  linkedinProfile?: string;
  university?: string;
  degreeAndBranch?: string;
  graduationYear?: number;
  internships?: string;
  technicalSkills?: string;
  softSkills?: string;
  hasExistingResume?: 'yes-improvement' | 'no-fresh';
  preferredResumeStyle?: 'simple-professional' | 'creative-modern' | 'ats-friendly';
  resumeFileUrl?: string; // Base64 encoded resume file
  interestedInMockInterview?: boolean;
  mockInterviewDomain?: ('technical' | 'hr' | 'both')[];
  paymentScreenshotUrl?: string;
  jobRoleForInterview?: string;
  consent: boolean;
  interests: string[];
  source: string; // How they found us
  createdAt: Date;
  updatedAt: Date;
}

export interface MockInterviewBooking {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  preferredDate: Date;
  preferredTime: string;
  timezone: string;
  experience: 'beginner' | 'intermediate' | 'advanced';
  industry: string;
  position: string;
  company?: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  meetingLink?: string;
  paymentScreenshot?: string; // Base64 encoded file data
  createdAt: Date;
  updatedAt: Date;
}

export interface ResumeSubmission {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  originalResumeUrl: string;
  tailoredResumeUrl?: string;
  jobDescription?: string;
  company?: string;
  position?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  feedback?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactForm {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  type: 'general' | 'support' | 'partnership' | 'feedback';
  status: 'new' | 'read' | 'replied' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  name?: string;
  interests: string[];
  status: 'active' | 'unsubscribed';
  subscribedAt: Date;
  unsubscribedAt?: Date;
}

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  EARLY_ACCESS: 'earlyAccess',
  MOCK_INTERVIEWS: 'mockInterviews',
  RESUME_SUBMISSIONS: 'resumeSubmissions',
  CONTACT_FORMS: 'contactForms',
  NEWSLETTER: 'newsletter',
} as const;

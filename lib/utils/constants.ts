export const SITE_CONFIG = {
  name: 'Flash Overseas',
  description: 'Your Gateway to Global Education',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ogImage: '/images/og-image.jpg',
};

export const INQUIRY_STATUS = {
  NEW: 'new',
  CONTACTED: 'contacted',
  QUALIFIED: 'qualified',
  CONVERTED: 'converted',
  CLOSED: 'closed',
} as const;

export const RESOURCE_CATEGORIES = {
  BROCHURE: 'brochure',
  GUIDE: 'guide',
  FORM: 'form',
  OTHER: 'other',
} as const;

export const GALLERY_CATEGORIES = {
  EVENT: 'event',
  SUCCESS: 'success',
  OFFICE: 'office',
  OTHER: 'other',
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  STAFF: 'staff',
} as const;

export const COUNTRIES = [
  'USA',
  'UK',
  'Canada',
  'Australia',
  'New Zealand',
  'Germany',
  'Ireland',
  'Singapore',
  'Dubai',
] as const;

export const TEST_PREPS = [
  'IELTS',
  'PTE',
  'TOEFL',
  'GRE',
  'GMAT',
  'SAT',
] as const;

export const SERVICES = [
  'Study Abroad Counseling',
  'Test Preparation',
  'Visa Assistance',
  'University Application',
  'Documentation Support',
  'Post-Arrival Services',
] as const;


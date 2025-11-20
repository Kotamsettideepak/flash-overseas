// Common Types
export interface BaseModel {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Service Types
export interface Service extends BaseModel {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  image: string;
  features: string[];
  isActive: boolean;
  order: number;
}

// Destination Types
export interface Destination extends BaseModel {
  name: string;
  slug: string;
  country: string;
  description: string;
  shortDescription: string;
  image: string;
  flagIcon: string;
  benefits: string[];
  popularUniversities: string[];
  requirements: string[];
  isActive: boolean;
  isFeatured: boolean;
  order: number;
}

// Test Prep Types
export interface TestPrep extends BaseModel {
  name: string;
  slug: string;
  fullName: string;
  description: string;
  shortDescription: string;
  image: string;
  icon: string;
  duration: string;
  modules: string[];
  features: string[];
  isActive: boolean;
  order: number;
}

// Testimonial Types
export interface Testimonial extends BaseModel {
  name: string;
  image?: string;
  country: string;
  university: string;
  course: string;
  rating: number;
  testimonial: string;
  video?: string;
  isActive: boolean;
  isFeatured: boolean;
  order: number;
}

// Inquiry/Lead Types
export interface Inquiry extends BaseModel {
  name: string;
  email: string;
  phone: string;
  service?: string;
  destination?: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';
  notes?: string;
  source: string;
}

// Gallery Types
export interface Gallery extends BaseModel {
  title: string;
  description?: string;
  image: string;
  category: 'event' | 'success' | 'office' | 'other';
  isActive: boolean;
  order: number;
}

// Resource Types (Brochures, PDFs)
export interface Resource extends BaseModel {
  title: string;
  description: string;
  fileUrl: string;
  fileType: 'pdf' | 'image' | 'document';
  fileName: string;
  fileSize: number;
  category: 'brochure' | 'guide' | 'form' | 'other';
  downloads: number;
  isActive: boolean;
}

// News/Updates Types
export interface News extends BaseModel {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  isActive: boolean;
  publishedAt: Date;
}

// Settings Types
export interface Settings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
  logo: string;
  favicon: string;
  heroSection: {
    title: string;
    subtitle: string;
    ctaText: string;
    backgroundImage: string;
  };
}

// User/Admin Types
export interface User extends BaseModel {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'staff';
  isActive: boolean;
  lastLogin?: Date;
}

// Form Data Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface CounselingFormData {
  name: string;
  email: string;
  phone: string;
  destination: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Analytics Types
export interface DashboardStats {
  totalInquiries: number;
  newInquiries: number;
  totalTestimonials: number;
  totalDestinations: number;
  totalServices: number;
  recentInquiries: Inquiry[];
}


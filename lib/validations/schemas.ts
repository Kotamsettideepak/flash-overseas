import { z } from 'zod';

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Counseling Form Schema
export const counselingFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  destination: z.string().min(1, 'Please select a destination'),
  service: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a date'),
  preferredTime: z.string().min(1, 'Please select a time'),
  message: z.string().optional(),
});

// Inquiry Schema
export const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  service: z.string().optional(),
  destination: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Login Schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Service Schema (Admin)
export const serviceSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  shortDescription: z.string().max(200, 'Short description must be less than 200 characters'),
  icon: z.string().min(1, 'Icon is required'),
  image: z.string().min(1, 'Image is required'),
  features: z.array(z.string()).min(1, 'At least one feature is required'),
  isActive: z.boolean().default(true),
  order: z.number().default(0),
});

// Destination Schema (Admin)
export const destinationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  slug: z.string().min(2, 'Slug must be at least 2 characters'),
  country: z.string().min(2, 'Country is required'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  shortDescription: z.string().max(200, 'Short description must be less than 200 characters'),
  image: z.string().min(1, 'Image is required'),
  flagIcon: z.string().min(1, 'Flag icon is required'),
  benefits: z.array(z.string()),
  popularUniversities: z.array(z.string()),
  requirements: z.array(z.string()),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  order: z.number().default(0),
});

// Testimonial Schema (Admin)
export const testimonialSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  image: z.string().optional(),
  country: z.string().min(2, 'Country is required'),
  university: z.string().min(2, 'University is required'),
  course: z.string().min(2, 'Course is required'),
  rating: z.number().min(1).max(5),
  testimonial: z.string().min(20, 'Testimonial must be at least 20 characters'),
  video: z.string().optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  order: z.number().default(0),
});


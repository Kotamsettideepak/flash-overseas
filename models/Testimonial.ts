import mongoose, { Schema, Model } from 'mongoose';
import { Testimonial } from '@/types';

const TestimonialSchema = new Schema<Testimonial>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    image: {
      type: String,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
    },
    university: {
      type: String,
      required: [true, 'University is required'],
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 5,
    },
    testimonial: {
      type: String,
      required: [true, 'Testimonial text is required'],
    },
    video: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const TestimonialModel: Model<Testimonial> =
  mongoose.models.Testimonial || mongoose.model<Testimonial>('Testimonial', TestimonialSchema);

export default TestimonialModel;


import mongoose, { Schema, Model } from 'mongoose';
import { Inquiry } from '@/types';

const InquirySchema = new Schema<Inquiry>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
    },
    service: {
      type: String,
    },
    destination: {
      type: String,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'converted', 'closed'],
      default: 'new',
    },
    notes: {
      type: String,
    },
    source: {
      type: String,
      default: 'website',
    },
  },
  {
    timestamps: true,
  }
);

const InquiryModel: Model<Inquiry> =
  mongoose.models.Inquiry || mongoose.model<Inquiry>('Inquiry', InquirySchema);

export default InquiryModel;


import mongoose, { Schema, Model } from 'mongoose';
import { Destination } from '@/types';

const DestinationSchema = new Schema<Destination>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      maxlength: 200,
    },
    image: {
      type: String,
      required: true,
    },
    flagIcon: {
      type: String,
      required: true,
    },
    benefits: [{
      type: String,
    }],
    popularUniversities: [{
      type: String,
    }],
    requirements: [{
      type: String,
    }],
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

const DestinationModel: Model<Destination> =
  mongoose.models.Destination || mongoose.model<Destination>('Destination', DestinationSchema);

export default DestinationModel;


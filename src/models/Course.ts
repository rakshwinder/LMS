import mongoose, { Schema, Document, Model } from 'mongoose';

// ─── Interface ───────────────────────────────────────────────────────────────────

export interface ICourse extends Document {
  title: string;
  description: string;
  thumbnail: string;
  level: 'Beginner' | 'Advanced';
  duration: number;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ──────────────────────────────────────────────────────────────────────

const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      trim: true,
    },
    thumbnail: {
      type: String,
      default: '',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Advanced'],
      default: 'Beginner',
    },
    duration: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ─── Model (singleton-safe for Next.js hot-reload) ──────────────────────────────

const CourseModel: Model<ICourse> =
  (mongoose.models.Course as Model<ICourse>) ?? mongoose.model<ICourse>('Course', CourseSchema);

export default CourseModel;

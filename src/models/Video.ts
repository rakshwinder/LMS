import mongoose, { Schema, Document, Model, Types } from 'mongoose';

// ─── Interface ───────────────────────────────────────────────────────────────────

export interface IVideo extends Document {
  courseId: Types.ObjectId;
  moduleId: Types.ObjectId | null;
  title: string;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  type: 'intro' | 'lesson' | 'final';
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ──────────────────────────────────────────────────────────────────────

const VideoSchema = new Schema<IVideo>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course ID is required'],
      index: true,
    },
    moduleId: {
      type: Schema.Types.ObjectId,
      ref: 'Module',
      default: null,
    },
    title: {
      type: String,
      required: [true, 'Video title is required'],
      trim: true,
    },
    videoUrl: {
      type: String,
      required: [true, 'Video URL is required'],
    },
    thumbnail: {
      type: String,
      default: '',
    },
    duration: {
      type: Number,
      default: 0,
    },
    type: {
      type: String,
      enum: ['intro', 'lesson', 'final'],
      default: 'lesson',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ─── Indexes ─────────────────────────────────────────────────────────────────────

VideoSchema.index({ courseId: 1, order: 1 });
VideoSchema.index({ moduleId: 1 });

// ─── Model (singleton-safe for Next.js hot-reload) ──────────────────────────────

const VideoModel: Model<IVideo> =
  (mongoose.models.Video as Model<IVideo>) ?? mongoose.model<IVideo>('Video', VideoSchema);

export default VideoModel;

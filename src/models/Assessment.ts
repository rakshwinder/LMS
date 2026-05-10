import mongoose, { Schema, Document, Model, Types } from 'mongoose';

// ─── Interface ───────────────────────────────────────────────────────────────────

export interface IAssessment extends Document {
  courseId: Types.ObjectId;
  questions: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ──────────────────────────────────────────────────────────────────────

const AssessmentSchema = new Schema<IAssessment>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course ID is required'],
      index: true,
    },
    questions: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Question',
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ─── Model (singleton-safe for Next.js hot-reload) ──────────────────────────────

const AssessmentModel: Model<IAssessment> =
  (mongoose.models.Assessment as Model<IAssessment>) ?? mongoose.model<IAssessment>('Assessment', AssessmentSchema);

export default AssessmentModel;

import mongoose, { Schema, Model } from 'mongoose';


// ─── Resource ─────────────────────────────────────────────────────────────────

export interface IResource {
  _id: string;
  title: string;
  description: string | null;
  file_url: string;
  category: string;
  created_at: Date;
}

const ResourceSchema = new Schema<IResource>({
  title: String,
  description: { type: String, default: null },
  file_url: String,
  category: String,
  created_at: { type: Date, default: Date.now },
}, { versionKey: false });

export const ResourceModel: Model<IResource> =
  (mongoose.models.Resource as Model<IResource>) ??
  mongoose.model<IResource>('Resource', ResourceSchema);


import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Accepted', 'Rejected', 'On Hold'];
export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Temporary', 'Other'];

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  position: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  employmentType: { type: String, enum: EMPLOYMENT_TYPES, default: 'Full-time' },
  appliedDate: { type: Date, default: Date.now },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  jobUrl: { type: String, trim: true, maxlength: 500, default: '' },
  notes: { type: String, trim: true, maxlength: 2000, default: '' }
}, { timestamps: true });

applicationSchema.index({ user: 1, createdAt: -1 });
export default mongoose.model('Application', applicationSchema);

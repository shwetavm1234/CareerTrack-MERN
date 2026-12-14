import Application, { STATUSES, EMPLOYMENT_TYPES } from '../models/Application.js';

const fields = ['company', 'position', 'location', 'employmentType', 'appliedDate', 'status', 'jobUrl', 'notes'];
function cleanPayload(body) {
  const out = {};
  for (const field of fields) if (body[field] !== undefined) out[field] = body[field];
  if (out.company !== undefined) out.company = String(out.company).trim();
  if (out.position !== undefined) out.position = String(out.position).trim();
  if (out.jobUrl && !/^https?:\/\//i.test(out.jobUrl)) throw Object.assign(new Error('Job URL must start with http:// or https://.'), { status: 400 });
  if (out.status && !STATUSES.includes(out.status)) throw Object.assign(new Error('Choose a valid application status.'), { status: 400 });
  if (out.employmentType && !EMPLOYMENT_TYPES.includes(out.employmentType)) throw Object.assign(new Error('Choose a valid employment type.'), { status: 400 });
  return out;
}
export async function listApplications(req, res, next) {
  try {
    const { search = '', status = 'All' } = req.query;
    const query = { user: req.userId };
    if (status !== 'All') {
      if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status filter.' });
      query.status = status;
    }
    if (search.trim()) query.$or = [
      { company: { $regex: search.trim(), $options: 'i' } },
      { position: { $regex: search.trim(), $options: 'i' } }
    ];
    const applications = await Application.find(query).sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) { next(err); }
}
export async function createApplication(req, res, next) {
  try {
    const data = cleanPayload(req.body);
    if (!data.company || !data.position) return res.status(400).json({ message: 'Company name and job position are required.' });
    const application = await Application.create({ ...data, user: req.userId });
    res.status(201).json({ application });
  } catch (err) { next(err); }
}
export async function getApplication(req, res, next) {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.userId });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ application });
  } catch (err) { next(err); }
}
export async function updateApplication(req, res, next) {
  try {
    const data = cleanPayload(req.body);
    if (data.company !== undefined && !data.company) return res.status(400).json({ message: 'Company name is required.' });
    if (data.position !== undefined && !data.position) return res.status(400).json({ message: 'Job position is required.' });
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, data,
      { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ application });
  } catch (err) { next(err); }
}
export async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted successfully.' });
  } catch (err) { next(err); }
}

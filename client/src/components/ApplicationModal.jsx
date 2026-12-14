import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getError } from '../services/api';
const statuses = ['Applied', 'Assessment', 'Interview', 'Accepted', 'Rejected', 'On Hold'];
const types = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Temporary', 'Other'];
const blank = { company: '', position: '', location: '', employmentType: 'Full-time', appliedDate: new Date().toISOString().slice(0,10), status: 'Applied', jobUrl: '', notes: '' };
export default function ApplicationModal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (open) { setForm(initial ? { ...blank, ...initial, appliedDate: initial.appliedDate?.slice(0,10) || blank.appliedDate } : blank); setError(''); } }, [open, initial]);
  if (!open) return null;
  const change = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));
  async function submit(e) {
    e.preventDefault(); setError('');
    if (!form.company.trim() || !form.position.trim()) return setError('Company name and job position are required.');
    if (form.jobUrl && !/^https?:\/\//i.test(form.jobUrl)) return setError('Job URL must begin with http:// or https://.');
    setSaving(true);
    try { await onSave({ ...form, company: form.company.trim(), position: form.position.trim() }); onClose(); }
    catch (err) { setError(getError(err)); } finally { setSaving(false); }
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <form className="modal-card" onSubmit={submit}>
      <div className="modal-head"><div><span className="eyebrow">{initial ? 'UPDATE RECORD' : 'NEW APPLICATION'}</span><h2>{initial ? 'Edit application' : 'Add an application'}</h2><p>Keep your job search details in one place.</p></div><button type="button" className="icon-button" onClick={onClose}><X/></button></div>
      <div className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={change} maxLength="100" placeholder="e.g. Frigga Cloud" required /></label>
        <label>Job position *<input name="position" value={form.position} onChange={change} maxLength="100" placeholder="e.g. Software Developer Intern" required /></label>
        <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Bengaluru" maxLength="100"/></label>
        <label>Employment type<select name="employmentType" value={form.employmentType} onChange={change}>{types.map(t=><option key={t}>{t}</option>)}</select></label>
        <label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={change}/></label>
        <label>Application status<select name="status" value={form.status} onChange={change}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
        <label className="full-field">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://company.com/careers/role"/></label>
        <label className="full-field">Notes<textarea name="notes" rows="3" value={form.notes} onChange={change} maxLength="2000" placeholder="Recruiter details, next steps, interview notes…"/></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Saving…' : initial ? 'Save changes' : 'Save application'}</button></div>
    </form>
  </div>;
}

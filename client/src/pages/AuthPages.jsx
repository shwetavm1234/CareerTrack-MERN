import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
function AuthShell({ children, title, subtitle }) {
  return <main className="auth-page"><section className="auth-aside"><a className="brand brand-light" href="/"><span className="brand-mark">C</span> CareerTrack</a><div className="auth-pitch"><span className="eyebrow">YOUR CAREER JOURNEY</span><h1>Make every opportunity count.</h1><p>One calm workspace to organize applications, track progress and move toward your next role.</p><div className="auth-points"><span><CheckCircle2/> Keep every application organized</span><span><CheckCircle2/> See your progress at a glance</span><span><CheckCircle2/> Stay in control of your job search</span></div></div><small className="auth-foot">Your next opportunity starts with a clear plan.</small></section><section className="auth-main"><div className="auth-card"><div className="auth-mobile-brand"><BriefcaseBusiness/> CareerTrack</div><span className="eyebrow">WELCOME TO CAREERTRACK</span><h2>{title}</h2><p className="auth-subtitle">{subtitle}</p>{children}</div></section></main>;
}
export function LoginPage() {
  const { user, login } = useAuth(); const navigate = useNavigate();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  if(user) return <Navigate to="/" replace/>;
  async function submit(e){e.preventDefault();setError('');setBusy(true);try{await login({email,password});navigate('/');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <AuthShell title="Welcome back" subtitle="Log in to continue managing your applications."><form onSubmit={submit} className="auth-form"><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/></label>{error&&<p className="form-error">{error}</p>}<button className="primary-button auth-submit" disabled={busy}>{busy?'Logging in…':'Log in'}</button></form><p className="auth-switch">New to CareerTrack? <Link to="/register">Create an account</Link></p></AuthShell>;
}
export function RegisterPage() {
  const { user, register } = useAuth(); const navigate = useNavigate();
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [confirm,setConfirm]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  if(user) return <Navigate to="/" replace/>;
  async function submit(e){e.preventDefault();setError('');if(password!==confirm)return setError('Passwords do not match.');setBusy(true);try{await register({name,email,password});navigate('/');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <AuthShell title="Create your account" subtitle="Set up your personal job search workspace."><form onSubmit={submit} className="auth-form"><label>Full name<input value={name} onChange={e=>setName(e.target.value)} minLength="2" maxLength="60" placeholder="Your name" required/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength="8" placeholder="At least 8 characters" required/></label><label>Confirm password<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength="8" placeholder="Re-enter password" required/></label>{error&&<p className="form-error">{error}</p>}<button className="primary-button auth-submit" disabled={busy}>{busy?'Creating account…':'Create account'}</button></form><p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p></AuthShell>;
}

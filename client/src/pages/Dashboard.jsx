import { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, CheckCircle2, Clock3, Plus, Search, Trash2, Pencil, MapPin, ExternalLink } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import AppLayout from '../components/AppLayout';
import ApplicationModal from '../components/ApplicationModal';
import api, { getError } from '../services/api';
import { useAuth } from '../context/AuthContext';

const statuses = ['Applied','Assessment','Interview','Accepted','Rejected','On Hold'];
const colors = { Applied:'#6f8fe4', Assessment:'#e5a34b', Interview:'#9a7be8', Accepted:'#55bd85', Rejected:'#e68b96', 'On Hold':'#9a9aab' };
export default function Dashboard() {
  const { user } = useAuth();
  const [items,setItems]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
  const [search,setSearch]=useState(''); const [filter,setFilter]=useState('All');
  const [modal,setModal]=useState(false); const [editing,setEditing]=useState(null);
  async function load(){setLoading(true);setError('');try{const {data}=await api.get('/applications');setItems(data.applications);}catch(e){setError(getError(e));}finally{setLoading(false);}}
  useEffect(()=>{load();},[]);
  const filtered=useMemo(()=>items.filter(a=>(filter==='All'||a.status===filter)&&`${a.company} ${a.position} ${a.location}`.toLowerCase().includes(search.toLowerCase())),[items,filter,search]);
  const count=s=>items.filter(a=>a.status===s).length;
  const chartData=statuses.map(name=>({name,value:count(name)})).filter(x=>x.value);
  async function save(payload){if(editing) await api.put(`/applications/${editing._id}`,payload);else await api.post('/applications',payload);setEditing(null);await load();}
  async function changeStatus(id,status){try{await api.put(`/applications/${id}`,{status});await load();}catch(e){setError(getError(e));}}
  async function remove(item){if(!window.confirm(`Delete the application for ${item.company} — ${item.position}?`))return;try{await api.delete(`/applications/${item._id}`);await load();}catch(e){setError(getError(e));}}
  function openAdd(){setEditing(null);setModal(true);} function openEdit(item){setEditing(item);setModal(true);}
  return <AppLayout onAdd={openAdd}>
    <section className="welcome-banner"><div><span className="eyebrow">YOUR CAREER JOURNEY</span><h2>Keep moving toward your next opportunity, {user?.name?.split(' ')[0]}.</h2><p>Track every application in one simple place.</p></div><div className="banner-decoration"><div className="banner-orbit"/><div className="banner-note">✓ &nbsp; Application tracked</div><div className="banner-note second">✦ &nbsp; New opportunity</div></div></section>
    {error&&<div className="alert-error" role="alert">{error}<button onClick={()=>setError('')}>Dismiss</button></div>}
    <section className="stats-grid">
      <Stat title="Total applications" value={items.length} note="Companies in your tracker" icon={<BriefcaseBusiness/>} tone="lavender"/>
      <Stat title="In progress" value={count('Applied')+count('Assessment')+count('Interview')+count('On Hold')} note="Waiting for the next update" icon={<Clock3/>} tone="blue"/>
      <Stat title="Accepted" value={count('Accepted')} note="Positive outcomes" icon={<CheckCircle2/>} tone="green"/>
      <Stat title="Rejected" value={count('Rejected')} note="Every attempt is progress" icon={<BriefcaseBusiness/>} tone="rose"/>
    </section>
    <section className="dashboard-grid" id="dashboard">
      <article className="panel applications-panel" id="applications">
        <div className="panel-heading"><div><h3>My applications</h3><p>Manage and update your job search</p></div><button className="secondary-button compact" onClick={openAdd}><Plus size={15}/> Add new</button></div>
        <div className="filters"><div className="search-field"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search company, role or location…"/></div><select value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Filter by status"><option>All</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></div>
        {loading?<div className="empty-state">Loading your applications…</div>:filtered.length===0?<div className="empty-state"><div className="empty-icon">▤</div><b>{items.length?'No matching applications':'Your tracker is ready'}</b><p>{items.length?'Try another search or status filter.':'Add your first company and start tracking your career journey.'}</p>{!items.length&&<button className="primary-button" onClick={openAdd}><Plus size={16}/> Add your first application</button>}</div>:
        <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>APPLIED</th><th>STATUS</th><th>UPDATE STATUS</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(item=><tr key={item._id}><td><div className="company-cell"><span className="company-mark">{item.company[0]?.toUpperCase()}</span><div><b>{item.company}</b><small>{item.position}</small>{item.location&&<small className="location"><MapPin size={11}/>{item.location}</small>}</div></div></td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><span className={`status-pill status-${item.status.toLowerCase().replace(' ','-')}`}>{item.status}</span></td><td><select className="status-select" value={item.status} onChange={e=>changeStatus(item._id,e.target.value)} aria-label={`Update ${item.company} status`}>{statuses.map(s=><option key={s}>{s}</option>)}</select></td><td><div className="row-actions"><button className="icon-button" title="Edit application" onClick={()=>openEdit(item)}><Pencil size={16}/></button>{item.jobUrl&&<a className="icon-button" title="Open job posting" href={item.jobUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/></a>}<button className="icon-button danger" title="Delete application" onClick={()=>remove(item)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
        <div className="table-footer">Showing {filtered.length} of {items.length} applications</div>
      </article>
      <aside className="right-column"><article className="panel summary-panel"><div className="panel-heading"><div><h3>Application summary</h3><p>Status breakdown</p></div></div>{chartData.length?<><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius={54} outerRadius={76} paddingAngle={3}>{chartData.map(entry=><Cell key={entry.name} fill={colors[entry.name]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="chart-center"><b>{items.length}</b><small>Applications</small></div></div><div className="legend">{statuses.map(s=><div key={s}><i style={{background:colors[s]}}/><span>{s}</span><b>{count(s)}</b></div>)}</div></>:<div className="chart-empty">Your status summary will appear when you add an application.</div>}</article><article className="tip-panel"><span>✦ &nbsp; A LITTLE REMINDER</span><h3>Every application is a step forward.</h3><p>Stay consistent, keep your statuses updated, and celebrate every bit of progress.</p></article></aside>
    </section>
    <ApplicationModal open={modal} initial={editing} onClose={()=>{setModal(false);setEditing(null);}} onSave={save}/>
  </AppLayout>;
}
function Stat({title,value,note,icon,tone}){return <article className="stat-card"><div className="stat-top"><span>{title}</span><span className={`stat-icon ${tone}`}>{icon}</span></div><strong>{value}</strong><small>{note}</small></article>}

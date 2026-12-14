import { BriefcaseBusiness, LayoutDashboard, LogOut, Plus, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function AppLayout({ children, onAdd }) {
  const { user, logout } = useAuth();
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="/"><span className="brand-mark">C</span> CareerTrack</a>
      <div className="nav-caption">WORKSPACE</div>
      <a className="nav-link active" href="#dashboard"><LayoutDashboard size={18}/> Dashboard</a>
      <a className="nav-link" href="#applications"><BriefcaseBusiness size={18}/> My applications</a>
      <div className="sidebar-bottom">
        <div className="help-card"><span>✦</span><b>Stay on track!</b><p>Keep your applications updated and follow your progress.</p></div>
        <div className="profile"><div className="avatar"><UserRound size={17}/></div><div className="profile-copy"><b>{user?.name}</b><small>{user?.email}</small></div><button className="icon-button" title="Log out" onClick={logout}><LogOut size={17}/></button></div>
      </div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div><div className="crumb">Workspace / Dashboard</div><h1>Dashboard overview</h1><p>Here's what's happening with your job applications.</p></div><button className="primary-button" onClick={onAdd}><Plus size={17}/> Add application</button></header>
      {children}
      <footer className="footer">© {new Date().getFullYear()} CareerTrack · Make your job search simpler.</footer>
    </main>
  </div>;
}

import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Truck, Users, Map, Wrench, Fuel, BarChart3, Settings, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} />, roles: ['Fleet Manager', 'Safety Officer', 'Financial Analyst'] },
    { name: 'Fleet', path: '/fleet', icon: <Truck size={20} />, roles: ['Fleet Manager', 'Safety Officer'] },
    { name: 'Drivers', path: '/drivers', icon: <Users size={20} />, roles: ['Fleet Manager', 'Safety Officer'] },
    { name: 'Trips', path: '/trips', icon: <Map size={20} />, roles: ['Fleet Manager', 'Driver'] },
    { name: 'Maintenance', path: '/maintenance', icon: <Wrench size={20} />, roles: ['Fleet Manager'] },
    { name: 'Fuel & Expenses', path: '/expenses', icon: <Fuel size={20} />, roles: ['Fleet Manager', 'Financial Analyst', 'Driver'] },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} />, roles: ['Fleet Manager', 'Financial Analyst'] },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} />, roles: ['Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'] },
  ];

  const allowedNavItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '0 1rem 2.5rem 1rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Transit<span className="text-gradient">Ops</span>
          </h2>
        </div>
        
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {allowedNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        {/* User Profile Snippet in Sidebar */}
        <div style={{ marginTop: 'auto', padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gradient)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
            {user?.name.charAt(0)}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user?.role}</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
            <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Welcome back, {user?.name.split(' ')[0]} 👋</span>
          </div>
          <button 
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)' }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </header>
        
        <div style={{ padding: '0 1.5rem 2rem 1.5rem' }}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;

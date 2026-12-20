import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '▦' },
  { to: '/applications', label: 'Applications', icon: '☰' },
  { to: '/applications/new', label: 'Add Application', icon: '+' },
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className='sidebar-brand'>
        <span className='brand-mark'>C</span>
        <span>CareerTrack</span>
      </div>
      <nav className='sidebar-nav'>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            onClick={onClose}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className='nav-icon'>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <p className='sidebar-footer'>Internship &amp; Job Tracker</p>
    </aside>
  );
}
import { Link } from 'react-router-dom';

export default function Navbar({ onMenuClick }) {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className='navbar'>
      <button type='button' className='menu-button' onClick={onMenuClick} aria-label='Open menu'>
        ☰
      </button>
      <span className='navbar-date'>{today}</span>
      <Link to='/applications/new' className='btn btn-primary'>
        + Add Application
      </Link>
    </header>
  );
}
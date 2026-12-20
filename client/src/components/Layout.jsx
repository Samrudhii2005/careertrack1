import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className='app-shell'>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className='backdrop' onClick={() => setSidebarOpen(false)} />}
      <div className='main-area'>
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className='content'>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
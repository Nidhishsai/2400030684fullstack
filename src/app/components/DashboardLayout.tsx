import { Outlet } from 'react-router';
import { Navbar } from './Navbar.jsx';
import { Sidebar } from './Sidebar';

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar />
      <main className="ml-64 mt-[73px] p-8">
        <Outlet />
      </main>
    </div>
  );
}
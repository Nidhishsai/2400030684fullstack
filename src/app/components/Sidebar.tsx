import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  BookMarked, 
  Download, 
  MessageSquare, 
  Shield 
} from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { cn } from './ui/utils';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  adminOnly?: boolean;
}

export function Sidebar() {
  const location = useLocation();
  const { isAdmin } = useAuth();

  const navItems: NavItem[] = [
    { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/dashboard' },
    { label: 'Textbooks', icon: <BookOpen className="w-5 h-5" />, path: '/resources?category=textbook' },
    { label: 'Research Papers', icon: <FileText className="w-5 h-5" />, path: '/resources?category=research-paper' },
    { label: 'Study Guides', icon: <BookMarked className="w-5 h-5" />, path: '/resources?category=study-guide' },
    { label: 'Downloads', icon: <Download className="w-5 h-5" />, path: '/downloads' },
    { label: 'Feedback', icon: <MessageSquare className="w-5 h-5" />, path: '/feedback' },
    { label: 'Admin Panel', icon: <Shield className="w-5 h-5" />, path: '/admin', adminOnly: true },
  ];

  const visibleNavItems = navItems.filter(item => !item.adminOnly || isAdmin);

  return (
    <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 top-[73px] bottom-0 overflow-y-auto">
      <nav className="p-4 space-y-1">
        {visibleNavItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path.includes('?') && location.pathname + location.search === item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
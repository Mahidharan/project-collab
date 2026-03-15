import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  Users, 
  MessageSquare, 
  FileBox, 
  Activity, 
  Settings 
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/app' },
  { name: 'Projects', icon: FolderKanban, path: '/app/projects' },
  { name: 'Tasks', icon: CheckSquare, path: '/app/tasks' },
  { name: 'Team Members', icon: Users, path: '/app/team' },
  { name: 'Messages', icon: MessageSquare, path: '/app/messages' },
  { name: 'Files', icon: FileBox, path: '/app/files' },
  { name: 'Activity', icon: Activity, path: '/app/activity' },
  { name: 'Settings', icon: Settings, path: '/app/settings' },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-surfaceDark border-r border-gray-800 flex flex-col h-full h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Nexus
        </h1>
        <p className="text-xs text-gray-400 mt-1">Collab Platform</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-primary/20 to-secondary/20 text-primary border-l-4 border-primary'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800'
              )
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-4 rounded-xl border border-primary/20">
          <h4 className="text-sm font-semibold text-gray-200">Pro Plan</h4>
          <p className="text-xs text-gray-400 mt-1 mb-3">Upgrade for more features</p>
          <button className="w-full text-xs btn-primary">Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

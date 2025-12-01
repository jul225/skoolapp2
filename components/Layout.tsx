import React, { useState } from 'react';
import { User, MenuItem } from '../types';
import { ROLE_MENUS } from '../constants';
import { Menu, Bell, Search, ChevronDown, LogOut, X, Sun, Moon } from 'lucide-react';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleTheme: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const SidebarItem = ({ item, active }: { item: MenuItem; active: boolean }) => (
  <div
    className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
      ${active 
        ? 'bg-brand-primary text-white shadow-lg shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }
    `}
  >
    <div className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
      {item.icon}
    </div>
    <span className="font-medium text-sm">{item.label}</span>
    {item.badge && (
      <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
        {item.badge}
      </span>
    )}
  </div>
);

const Layout: React.FC<LayoutProps> = ({ 
  user, 
  onLogout, 
  children, 
  isDarkMode, 
  toggleTheme,
  currentPath,
  onNavigate
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuSections = ROLE_MENUS[user.role] || [];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden transition-colors duration-200">
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-brand-dark/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-brand-dark text-white transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col h-full border-r border-slate-800
        `}
      >
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 cursor-pointer" onClick={() => onNavigate('/dashboard')}>
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center mr-3 font-bold text-white shadow-lg shadow-blue-500/30">
            S
          </div>
          <span className="text-xl font-bold tracking-tight">SkoolApp 10.0</span>
          <button 
            className="ml-auto lg:hidden text-slate-400"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6 no-scrollbar">
          {menuSections.map((section, idx) => (
            <div key={idx}>
              {section.title && (
                <h4 className="px-4 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {section.title}
                </h4>
              )}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <div key={item.id} onClick={() => {
                    onNavigate(item.path);
                    if(window.innerWidth < 1024) setIsMobileMenuOpen(false);
                  }}>
                    <SidebarItem item={item} active={currentPath === item.path} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* User Profile Mini (Bottom) */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-300">
               {user.name.charAt(0)}
             </div>
             <div className="flex-1 min-w-0">
               <p className="text-sm font-medium text-white truncate">{user.name}</p>
               <p className="text-xs text-slate-500 truncate capitalize">{user.role.toLowerCase().replace('_', ' ')}</p>
             </div>
             <button onClick={onLogout} className="text-slate-400 hover:text-red-400 transition-colors">
               <LogOut size={18} />
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        
        {/* Top Header */}
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 z-30 sticky top-0 transition-colors duration-200">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              <Menu size={24} />
            </button>
            
            {/* School Context Selector */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{user.schoolName}</span>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs text-slate-500">2023-2024</span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Spotlight Search Trigger */}
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 hover:border-blue-300 dark:hover:border-blue-500 transition-colors cursor-text group w-64">
              <Search size={16} className="group-hover:text-blue-400" />
              <span className="text-sm">Rechercher (Ctrl+K)</span>
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          {children}
        </main>

      </div>
    </div>
  );
};

export default Layout;
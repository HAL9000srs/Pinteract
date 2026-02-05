import React from 'react';
import { Home, Compass, Bookmark, Bell, MessageCircle, Moon, Sun, Settings, Plus, Users, Layout as LayoutIcon } from 'lucide-react';

interface SidebarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onNavigate: (view: 'home' | 'profile' | 'settings' | 'following' | 'messages' | 'notifications' | 'board' | 'create-pin' | 'search') => void;
  currentView: 'home' | 'profile' | 'settings' | 'following' | 'messages' | 'notifications' | 'board' | 'create-pin' | 'search';
  onCreateBoard: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isDarkMode, toggleTheme, onNavigate, currentView, onCreateBoard }) => {
  return (
    <div className="fixed left-0 top-0 h-screen w-[80px] flex flex-col items-center py-6 border-r border-gray-100 dark:border-pinterest-darkHover bg-white dark:bg-black z-50">
      {/* Logo */}
      <div className="mb-8">
        <div 
            onClick={() => onNavigate('home')}
            className="w-10 h-10 bg-pinterest-red rounded-full flex items-center justify-center text-white font-bold text-xl cursor-pointer hover:opacity-90 transition-opacity"
        >
          P
        </div>
      </div>

      {/* Nav Items */}
      <div className="flex-1 flex flex-col space-y-6 w-full items-center">
        <NavIcon 
            icon={<Home size={26} />} 
            label="Home" 
            active={currentView === 'home'} 
            onClick={() => onNavigate('home')}
        />

        <NavIcon 
            icon={<Users size={26} />} 
            label="Following" 
            active={currentView === 'following'} 
            onClick={() => onNavigate('following')}
        />
        
        <button 
          onClick={() => onNavigate('create-pin')}
          className={`p-3 rounded-xl transition-all duration-200 group relative flex items-center justify-center ${currentView === 'create-pin' ? 'bg-black dark:bg-white text-white dark:text-black' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-pinterest-darkHover'}`}
          title="Create"
        >
          <Plus size={26} />
          <span className="sr-only">Create</span>
        </button>

        <NavIcon 
            icon={<Compass size={26} />} 
            label="Explore" 
            active={currentView === 'search'}
            onClick={() => onNavigate('search')}
        />

        <NavIcon 
            icon={<Bell size={26} />} 
            label="Notifications" 
            active={currentView === 'notifications'} 
            onClick={() => onNavigate('notifications')}
        />
        
        <NavIcon 
            icon={<MessageCircle size={26} />} 
            label="Messages" 
            active={currentView === 'messages'}
            onClick={() => onNavigate('messages')}
        />
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col space-y-6 w-full items-center mb-4">
        <button 
          onClick={toggleTheme}
          className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-pinterest-darkHover transition-colors"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        
        <button 
            onClick={() => onNavigate('settings')}
            className={`p-3 rounded-full transition-colors ${currentView === 'settings' ? 'bg-black dark:bg-white text-white dark:text-black' : 'hover:bg-gray-100 dark:hover:bg-pinterest-darkHover'}`}
        >
          <Settings size={26} />
        </button>
        
        {/* Profile Avatar */}
        <div 
            onClick={() => onNavigate('profile')}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold overflow-hidden cursor-pointer transition-all border-2 ${currentView === 'profile' ? 'border-black dark:border-white' : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'}`}
        >
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

interface NavIconProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavIcon: React.FC<NavIconProps> = ({ icon, label, active, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`p-3 rounded-xl transition-all duration-200 group relative flex items-center justify-center
      ${active ? 'bg-black dark:bg-white text-white dark:text-black' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-pinterest-darkHover'}`}
    >
      {icon}
      <span className="sr-only">{label}</span>
    </button>
  );
};
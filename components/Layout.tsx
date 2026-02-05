import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onNavigate: (view: 'home' | 'profile' | 'settings' | 'following' | 'messages' | 'notifications' | 'board' | 'create-pin' | 'search') => void;
  currentView: 'home' | 'profile' | 'settings' | 'following' | 'messages' | 'notifications' | 'board' | 'create-pin' | 'search';
  onCreateBoard: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, isDarkMode, toggleTheme, onNavigate, currentView, onCreateBoard }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 flex">
      {/* Sidebar - Fixed on Desktop */}
      <Sidebar 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
        onNavigate={onNavigate} 
        currentView={currentView}
        onCreateBoard={onCreateBoard}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-[80px] w-[calc(100%-80px)]">
        <Header />
        <main className="flex-1 mt-20 md:mt-24 w-full max-w-[1800px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
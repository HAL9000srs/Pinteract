import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { PinGrid } from './components/PinGrid';
import { PinDetail } from './components/PinDetail';
import { UserProfile } from './components/UserProfile';
import { SettingsPage } from './components/Settings';
import { CreateBoardModal } from './components/CreateBoardModal';
import { FollowingFeed } from './components/FollowingFeed';
import { LandingPage } from './components/LandingPage';
import { LoginModal } from './components/LoginModal';
import { SignUpModal } from './components/SignUpModal';
import { MessagesPage } from './components/MessagesPage';
import { NotificationsPage } from './components/NotificationsPage';
import { BoardDetailsPage } from './components/BoardDetailsPage';
import { CreatePinPage } from './components/CreatePinPage';
import { SearchResultsPage } from './components/SearchResultsPage';
import { PinData } from './types';

// Helper to generate random pins
const generatePins = (count: number, startIndex: number): PinData[] => {
  return Array.from({ length: count }).map((_, i) => {
    const id = startIndex + i;
    // Random aspect ratios mostly vertical
    const width = 600;
    const height = Math.floor(Math.random() * (900 - 400 + 1) + 400);
    
    return {
      id: `pin-${id}`,
      imageUrl: `https://picsum.photos/seed/${id * 456}/${width}/${height}`,
      title: `Pin Title ${id}`,
      author: `User ${id}`,
      height: height,
    };
  });
};

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState<boolean>(false);
  
  const [pins, setPins] = useState<PinData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPin, setSelectedPin] = useState<PinData | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'settings' | 'following' | 'messages' | 'notifications' | 'board' | 'create-pin' | 'search'>('home');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  // Initial load
  useEffect(() => {
    setPins(generatePins(20, 0));
  }, []);

  // Theme toggle handler
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Sync theme with HTML class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Infinite Scroll Handler
  const handleScroll = useCallback(() => {
    if (loading || selectedPin || currentView !== 'home' || !isLoggedIn) return; // Only scroll on home and logged in

    const scrolledToBottom =
      window.innerHeight + document.documentElement.scrollTop >=
      document.documentElement.offsetHeight - 500; // Trigger 500px before bottom

    if (scrolledToBottom) {
      setLoading(true);
      // Simulate network delay
      setTimeout(() => {
        setPins((prevPins) => [...prevPins, ...generatePins(10, prevPins.length)]);
        setLoading(false);
      }, 500);
    }
  }, [loading, selectedPin, currentView, isLoggedIn]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Handlers for Auth Modals
  const openLogin = () => {
    setIsSignUpModalOpen(false);
    setIsLoginModalOpen(true);
  };

  const openSignUp = () => {
    setIsLoginModalOpen(false);
    setIsSignUpModalOpen(true);
  };

  const closeAuthModals = () => {
    setIsLoginModalOpen(false);
    setIsSignUpModalOpen(false);
  };

  if (!isLoggedIn) {
    return (
      <>
        <LandingPage 
          onLogin={openLogin} 
          onSignUp={openSignUp}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />
        <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={closeAuthModals}
            onLogin={() => {
                closeAuthModals();
                setIsLoggedIn(true);
            }}
            onSignUpClick={openSignUp}
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
        />
        <SignUpModal 
            isOpen={isSignUpModalOpen}
            onClose={closeAuthModals}
            onLoginClick={openLogin}
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
        />
      </>
    );
  }

  // Standalone view for Create Pin
  if (currentView === 'create-pin') {
    return (
        <CreatePinPage 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme}
            onNavigate={(view) => setCurrentView(view)}
        />
    );
  }

  // Standalone view for Search Results
  if (currentView === 'search') {
    return (
        <SearchResultsPage 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme}
            onNavigate={(view) => setCurrentView(view)}
        />
    );
  }

  return (
    <>
      <Layout 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme}
        onNavigate={(view) => {
          setCurrentView(view);
          setSelectedPin(null);
          window.scrollTo(0, 0);
        }}
        currentView={currentView}
        onCreateBoard={() => setIsCreateModalOpen(true)}
      >
        <div className="px-2 md:px-4 w-full min-h-screen">
          {selectedPin ? (
            <PinDetail pin={selectedPin} onBack={() => setSelectedPin(null)} />
          ) : currentView === 'profile' ? (
            <UserProfile onNavigate={(view) => setCurrentView(view)} />
          ) : currentView === 'settings' ? (
            <SettingsPage />
          ) : currentView === 'following' ? (
            <FollowingFeed onPinClick={setSelectedPin} />
          ) : currentView === 'messages' ? (
            <MessagesPage />
          ) : currentView === 'notifications' ? (
            <NotificationsPage />
          ) : currentView === 'board' ? (
            <BoardDetailsPage onPinClick={setSelectedPin} />
          ) : (
            <>
              <PinGrid pins={pins} onPinClick={setSelectedPin} />
              {loading && (
                <div className="w-full flex justify-center py-8">
                  <div className="w-8 h-8 border-4 border-pinterest-green border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </>
          )}
        </div>
      </Layout>
      
      <CreateBoardModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />
    </>
  );
};

export default App;
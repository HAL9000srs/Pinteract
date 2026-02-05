import React, { useState, useEffect } from 'react';
import { X, Rocket, Sun, Moon } from 'lucide-react';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose, onLoginClick, isDarkMode, toggleTheme }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setIsVisible(true);
    } else {
        const timer = setTimeout(() => setIsVisible(false), 300);
        return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md transition-all duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className={`bg-white dark:bg-[#15171c] w-full max-w-[480px] rounded-[32px] border border-gray-200 dark:border-gray-800 p-8 relative flex flex-col shadow-2xl transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}>
        
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
        >
            <X className="w-5 h-5 text-gray-400" />
        </button>

        {/* Header Icon */}
        <div className="flex flex-col items-center mb-6">
             <div className="w-16 h-16 bg-[#1e293b] rounded-full flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/10">
                <Rocket className="w-8 h-8 text-[#00B5FF]" fill="currentColor" />
             </div>
             <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-2 tracking-tight">Welcome to our<br/>community</h2>
             <p className="text-gray-500 dark:text-gray-400 text-sm text-center">Create an account to start curating your world.</p>
        </div>

        <div className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
                <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full bg-gray-50 dark:bg-[#202328] border border-gray-200 dark:border-gray-700/50 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] focus:border-transparent outline-none transition-all"
                />
            </div>

            {/* Password Input */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Create Password</label>
                <input 
                    type="password"
                    placeholder="Enter a strong password"
                    className="w-full bg-gray-50 dark:bg-[#202328] border border-gray-200 dark:border-gray-700/50 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] focus:border-transparent outline-none transition-all"
                />
            </div>

            {/* Age Input */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Age</label>
                <input 
                    type="number"
                    placeholder="How old are you?"
                    className="w-full bg-gray-50 dark:bg-[#202328] border border-gray-200 dark:border-gray-700/50 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] focus:border-transparent outline-none transition-all"
                />
            </div>

            {/* Continue Button */}
            <button 
                className="w-full bg-[#00B5FF] hover:bg-[#009bd9] text-white dark:text-black font-bold py-3.5 rounded-full transition-all shadow-lg shadow-blue-500/20 mt-4 text-base"
            >
                Continue
            </button>

            {/* Divider */}
            <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
                <span className="flex-shrink-0 mx-4 text-gray-400 dark:text-gray-600 text-xs font-medium uppercase tracking-widest">OR</span>
                <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
            </div>

            {/* Social Logins */}
            <div className="space-y-3">
                <button className="w-full bg-transparent border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-full transition-colors flex items-center justify-center gap-3 text-sm">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                </button>
                <button className="w-full bg-transparent border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-full transition-colors flex items-center justify-center gap-3 text-sm">
                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.603-2.797 4.16v1.912h4.141l-.542 3.667h-3.599v7.98H9.101Z" />
                    </svg>
                    Continue with Facebook
                </button>
            </div>

            {/* Footer Text */}
            <div className="text-center mt-6">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Already a member? <button onClick={onLoginClick} className="text-[#00B5FF] font-bold hover:underline">Log in</button>
                </p>
            </div>
            
            <p className="text-[10px] text-center text-gray-400 dark:text-gray-600 mt-4 leading-tight">
                By continuing, you agree to ImageHub's <a href="#" className="underline">Terms of Service</a> and acknowledge you've read our <a href="#" className="underline">Privacy Policy</a>.
            </p>
        </div>
      </div>
      
      {/* Theme Toggle - Visible on Modal Layer */}
      <div className="fixed bottom-6 left-6 z-[110]">
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white dark:bg-[#1f1f1f] rounded-full shadow-lg border border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white hover:scale-110 transition-transform"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </div>
  );
};
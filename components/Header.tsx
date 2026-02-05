import React, { useState } from 'react';
import { Search, Mic } from 'lucide-react';

export const Header: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className="fixed top-0 left-[80px] right-0 h-20 bg-white dark:bg-black z-40 flex items-center px-4 md:px-8 space-x-4">
      
      {/* Search Bar */}
      <div className="flex-1 max-w-[1400px]">
        <div className={`
          flex items-center w-full h-12 rounded-full px-4 transition-colors duration-200
          ${isFocused 
            ? 'bg-white dark:bg-pinterest-darkHover ring-4 ring-blue-100 dark:ring-gray-700' 
            : 'bg-gray-100 dark:bg-pinterest-darkHover hover:bg-gray-200 dark:hover:bg-[#353535]'}
        `}>
          <Search className="text-gray-500 dark:text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search" 
            className="flex-1 bg-transparent border-none outline-none px-3 text-base text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <button className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
             <Mic className="text-gray-900 dark:text-white w-5 h-5" />
          </button>
        </div>
      </div>

    </header>
  );
};
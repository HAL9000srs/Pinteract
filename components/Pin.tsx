import React from 'react';
import { PinData } from '../types';
import { Upload, MoreHorizontal } from 'lucide-react';

interface PinProps {
  pin: PinData;
  onClick?: () => void;
}

export const Pin: React.FC<PinProps> = ({ pin, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative group cursor-zoom-in break-inside-avoid mb-2"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gray-200 dark:bg-gray-800">
        <img 
          src={pin.imageUrl} 
          alt={pin.title}
          className="w-full h-auto object-cover transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3 md:p-4">
          
          {/* Top Section */}
          <div className="flex justify-between items-start">
            <span className="text-white font-medium text-sm flex items-center opacity-0 group-hover:opacity-100 transition-opacity delay-75 transform translate-y-[-10px] group-hover:translate-y-0 duration-200">
               {/* Optional profile text */}
            </span>
            <button 
              className="bg-pinterest-red text-white px-4 py-3 rounded-full font-bold text-sm hover:bg-[#ad081b] transition-colors shadow-sm transform translate-y-[-10px] group-hover:translate-y-0 duration-200"
              onClick={(e) => { e.stopPropagation(); }}
            >
              Save
            </button>
          </div>

          {/* Bottom Section */}
          <div className="flex justify-between items-center transform translate-y-[10px] group-hover:translate-y-0 transition-transform duration-200">
             <div className="flex space-x-2">
               <button 
                 className="w-9 h-9 bg-white/90 dark:bg-[#252525]/90 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-[#353535] text-black dark:text-white transition-colors"
                 onClick={(e) => { e.stopPropagation(); }}
               >
                  <Upload size={18} />
               </button>
               <button 
                 className="w-9 h-9 bg-white/90 dark:bg-[#252525]/90 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-[#353535] text-black dark:text-white transition-colors"
                 onClick={(e) => { e.stopPropagation(); }}
               >
                  <MoreHorizontal size={20} />
               </button>
             </div>
          </div>
        </div>
      </div>
      
      {/* Meta Info */}
      <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:underline cursor-pointer">
        {pin.title}
      </h3>
      <div className="flex items-center gap-2 mt-1">
          <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
             <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${pin.author}`} 
                alt="avatar"
                className="w-full h-full object-cover" 
             />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            <span className="opacity-70">by</span> {pin.author}
          </p>
      </div>
    </div>
  );
};
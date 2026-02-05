import React, { useEffect, useState } from 'react';
import { Share, Bookmark } from 'lucide-react';
import { PinData } from '../types';

const profilePins = [
  { id: 'p1', title: 'Landscape of Pattonits', imageUrl: 'https://picsum.photos/seed/pattonits/600/500', height: 500 },
  { id: 'p2', title: 'Abstract Art', imageUrl: 'https://picsum.photos/seed/abstract99/600/600', height: 600 },
  { id: 'p3', title: 'Portrait 2', imageUrl: 'https://picsum.photos/seed/portrait2/600/400', height: 400 },
  { id: 'p4', title: 'Virtual Artist & Photograph', imageUrl: 'https://picsum.photos/seed/lines/600/800', height: 800 },
  { id: 'p5', title: 'The Landsnsge by Pantarisa', imageUrl: 'https://picsum.photos/seed/lands/600/450', height: 450 },
  { id: 'p6', title: 'Treo Hoter', imageUrl: 'https://picsum.photos/seed/cliff/600/600', height: 600 },
  { id: 'p7', title: 'Landscape', imageUrl: 'https://picsum.photos/seed/facecolor/600/750', height: 750 },
  { id: 'p8', title: 'Bight Land', imageUrl: 'https://picsum.photos/seed/snow/600/500', height: 500 },
  { id: 'p9', title: 'Abstract Face', imageUrl: 'https://picsum.photos/seed/artface/600/650', height: 650 },
  { id: 'p10', title: 'Suit Gunieot', imageUrl: 'https://picsum.photos/seed/bw/600/400', height: 400 },
];

interface UserProfileProps {
    onNavigate?: (view: 'settings') => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ onNavigate }) => {
  const [columns, setColumns] = useState<typeof profilePins[]>([]);

  useEffect(() => {
    const calculateColumns = () => {
      const width = window.innerWidth;
      let colCount = 2; // Mobile
      if (width >= 768) colCount = 3;
      if (width >= 1024) colCount = 4;
      if (width >= 1280) colCount = 5;

      const newColumns: typeof profilePins[] = Array.from({ length: colCount }, () => []);

      profilePins.forEach((pin, index) => {
        newColumns[index % colCount].push(pin);
      });

      setColumns(newColumns);
    };

    calculateColumns();
    window.addEventListener('resize', calculateColumns);
    return () => window.removeEventListener('resize', calculateColumns);
  }, []);

  return (
    <div className="w-full flex flex-col items-center animate-in fade-in duration-500">
      
      {/* Profile Header */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 mb-12 mt-4 px-4">
         {/* Avatar */}
         <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-200 overflow-hidden shrink-0 border-4 border-white dark:border-black shadow-lg">
            <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                alt="Alex Chen" 
                className="w-full h-full object-cover" 
            />
         </div>
         
         {/* Info */}
         <div className="flex-1 text-center md:text-left pt-2">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">Alex Chen</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">@alexchen_art</p>
            <p className="text-gray-900 dark:text-gray-200 text-base max-w-lg mx-auto md:mx-0 leading-relaxed">
               Digital Artist & Photographer. Exploring the visual world through lens and code.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-6 mt-4 text-sm font-medium">
               <span className="text-gray-900 dark:text-white text-base">4.5K <span className="text-gray-500 dark:text-gray-400 font-normal">Followers</span></span>
               <span className="text-gray-900 dark:text-white text-base">1.2K <span className="text-gray-500 dark:text-gray-400 font-normal">Following</span></span>
            </div>
         </div>
         
         {/* Actions */}
         <div className="flex gap-3 mt-2 md:mt-4">
            <button 
                onClick={() => onNavigate && onNavigate('settings')}
                className="px-6 py-2.5 bg-gray-200 dark:bg-[#27272a] text-gray-900 dark:text-white rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-[#3f3f46] transition-colors text-sm"
            >
               Edit Profile
            </button>
            <button className="px-6 py-2.5 bg-gray-200 dark:bg-[#27272a] text-gray-900 dark:text-white rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-[#3f3f46] transition-colors flex items-center text-sm">
               <Share className="w-4 h-4 mr-2" /> Share
            </button>
         </div>
      </div>

      {/* Tabs */}
      <div className="w-full max-w-5xl px-4 mb-8">
        <div className="flex gap-8 border-b border-gray-200 dark:border-gray-800">
            <button className="pb-3 border-b-2 border-black dark:border-white text-black dark:text-white font-semibold text-base">Created</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 font-medium text-base transition-colors">Saved</button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex gap-4 justify-center w-full px-4 pb-12">
        {columns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-4 w-full max-w-[300px]">
            {col.map((pin) => (
                <div key={pin.id} className="group relative flex flex-col rounded-xl overflow-hidden cursor-pointer">
                    <div className="bg-gray-200 dark:bg-[#18181b] rounded-xl overflow-hidden">
                        <img 
                            src={pin.imageUrl} 
                            alt={pin.title} 
                            className="w-full h-auto object-cover hover:opacity-90 transition-opacity" 
                        />
                        <div className="p-4 flex flex-col relative">
                            <h3 className="text-gray-900 dark:text-white font-medium text-sm line-clamp-1">{pin.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">by alexchen_art</p>
                            <div className="absolute bottom-4 right-4 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <Bookmark size={18} />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        ))}
      </div>

    </div>
  );
};
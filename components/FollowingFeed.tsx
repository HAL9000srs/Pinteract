import React, { useState } from 'react';
import { PinData } from '../types';
import { PinGrid } from './PinGrid';

interface FollowingFeedProps {
  onPinClick: (pin: PinData) => void;
}

export const FollowingFeed: React.FC<FollowingFeedProps> = ({ onPinClick }) => {
  const [viewMode, setViewMode] = useState<'masonry' | 'list'>('masonry');

  const creators = [
    { name: 'design_daily', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { name: 'pixel_perfect', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { name: 'nature_vibe', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { name: 'minimalist_art', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { name: 'creative_dev', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
    { name: 'urban_street', img: 'https://images.unsplash.com/photo-1521119989659-a83eee488058?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
  ];

  const pins: PinData[] = [
    { id: 'f1', title: 'Moody Peaks', author: 'alex_art', imageUrl: 'https://picsum.photos/seed/moody/600/600', height: 600 },
    { id: 'f2', title: 'Night Setup', author: 'tech_spaces', imageUrl: 'https://picsum.photos/seed/setup/600/600', height: 600 },
    { id: 'f3', title: 'Giant Woods', author: 'wanderlust', imageUrl: 'https://picsum.photos/seed/woods/600/800', height: 800 },
    { id: 'f4', title: 'Modern Glass', author: 'architecture_now', imageUrl: 'https://picsum.photos/seed/glass/600/600', height: 600 },
    { id: 'f5', title: 'Vibrant Energy', author: 'color_theory', imageUrl: 'https://picsum.photos/seed/energy/600/600', height: 600 },
    { id: 'f6', title: 'Neon Nights', author: 'street_vibe', imageUrl: 'https://picsum.photos/seed/neon/600/600', height: 600 },
    { id: 'f7', title: 'Abstract Flow', author: 'design_daily', imageUrl: 'https://picsum.photos/seed/abstract/600/700', height: 700 },
    { id: 'f8', title: 'Urban Jungle', author: 'city_life', imageUrl: 'https://picsum.photos/seed/urban/600/500', height: 500 },
  ];

  return (
    <div className="w-full animate-in fade-in duration-500 pb-20">
      {/* Creators Section */}
      <div className="mb-12 pt-4">
        <div className="flex justify-between items-end mb-6 px-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">New from creators</h2>
            <button className="text-[#00B5FF] hover:underline text-sm font-medium">View all</button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 px-2 no-scrollbar">
            {creators.map((creator, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group">
                    <div className="p-[3px] rounded-full bg-gradient-to-tr from-[#00B5FF] to-[#00D4FF] group-hover:scale-105 transition-transform">
                        <div className="w-20 h-20 rounded-full border-4 border-white dark:border-black overflow-hidden bg-gray-200">
                            <img src={creator.img} alt={creator.name} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{creator.name}</span>
                </div>
            ))}
        </div>
      </div>

      {/* Feed Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 px-2 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">Following Feed</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Latest inspiration from people you follow</p>
        </div>
        
        {/* View Toggle */}
        <div className="bg-gray-100 dark:bg-[#1f1f1f] p-1 rounded-full flex">
            <button 
                onClick={() => setViewMode('masonry')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${viewMode === 'masonry' ? 'bg-white dark:bg-[#353535] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
            >
                Masonry
            </button>
            <button 
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-white dark:bg-[#353535] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
            >
                List
            </button>
        </div>
      </div>

      {/* Grid */}
      <PinGrid pins={pins} onPinClick={onPinClick} />
    </div>
  );
};
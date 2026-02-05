import React, { useState } from 'react';
import { Share2, MoreHorizontal, LayoutGrid, Users, Eye, Plus } from 'lucide-react';
import { PinGrid } from './PinGrid';
import { PinData } from '../types';

const boardPins: PinData[] = [
    { id: 'b1', title: 'Minimalist Sofa', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
    { id: 'b2', title: 'Neon Sign Art', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1555685812-4b943f3db9f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
    { id: 'b3', title: 'Coffee Latte Art', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
    { id: 'b4', title: 'Modern Architecture', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
    { id: 'b5', title: 'Mountain Sunset', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
    { id: 'b6', title: 'Workspace Setup', author: 'Marcus Thorne', imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
];

interface BoardDetailsPageProps {
    onPinClick: (pin: PinData) => void;
}

export const BoardDetailsPage: React.FC<BoardDetailsPageProps> = ({ onPinClick }) => {
  return (
    <div className="w-full max-w-[1600px] mx-auto p-6 animate-in fade-in duration-300">
       
       <div className="flex flex-col lg:flex-row gap-8">
           
           {/* Main Content (Left) */}
           <div className="flex-1 min-w-0">
               {/* Board Header */}
               <div className="mb-10">
                   <div className="flex justify-between items-start mb-6">
                       <div>
                           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">Modern Minimalism</h1>
                           <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
                               Curated selection of architectural excellence, clean interior lines, and functional design objects. Exploring the beauty of simplicity and space.
                           </p>
                       </div>
                       <div className="flex items-center gap-3">
                           <button className="flex items-center gap-2 px-5 py-2.5 bg-[#00B5FF] hover:bg-[#009bd9] text-white rounded-full font-bold transition-all shadow-lg shadow-blue-500/20">
                               <Share2 size={18} />
                               Share
                           </button>
                           <button className="p-2.5 bg-gray-100 dark:bg-[#27272a] hover:bg-gray-200 dark:hover:bg-[#3f3f46] rounded-full text-gray-900 dark:text-white transition-colors">
                               <MoreHorizontal size={24} />
                           </button>
                       </div>
                   </div>
                   
                   <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" alt="Creator" className="w-full h-full object-cover" />
                       </div>
                       <p className="text-sm font-medium text-gray-900 dark:text-white">
                           Created by <span className="font-bold">Marcus Thorne</span>
                       </p>
                   </div>
               </div>

               {/* Board Pins */}
               <div className="mt-8">
                   <PinGrid pins={boardPins} onPinClick={onPinClick} />
               </div>
           </div>

           {/* Sidebar (Right) */}
           <div className="w-full lg:w-80 flex-shrink-0 space-y-6">
               
               {/* Board Stats Card */}
               <div className="bg-gray-50 dark:bg-[#18181b] rounded-3xl p-6 border border-gray-200 dark:border-gray-800">
                   <h3 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">Board Stats</h3>
                   
                   <div className="space-y-6">
                       <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
                               <LayoutGrid size={20} className="text-[#00B5FF]" />
                               <span className="font-medium">Total Pins</span>
                           </div>
                           <span className="font-bold text-gray-900 dark:text-white text-lg">124</span>
                       </div>

                       <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
                               <Users size={20} className="text-[#00B5FF]" />
                               <span className="font-medium">Followers</span>
                           </div>
                           <span className="font-bold text-gray-900 dark:text-white text-lg">2.4k</span>
                       </div>

                       <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
                               <Eye size={20} className="text-[#00B5FF]" />
                               <span className="font-medium">Monthly Views</span>
                           </div>
                           <span className="font-bold text-gray-900 dark:text-white text-lg">12.8k</span>
                       </div>
                   </div>
               </div>

               {/* Collaborators Card */}
               <div className="bg-gray-50 dark:bg-[#18181b] rounded-3xl p-6 border border-gray-200 dark:border-gray-800">
                   <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">Collaborators</h3>
                   
                   <div className="flex items-center mb-6">
                       <div className="flex -space-x-3">
                           {['Felix', 'Jessica', 'Amelia'].map((seed, i) => (
                               <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-[#18181b] overflow-hidden bg-gray-200">
                                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} alt="Collab" />
                               </div>
                           ))}
                           <div className="w-10 h-10 rounded-full border-2 border-white dark:border-[#18181b] bg-[#27272a] flex items-center justify-center text-white text-xs font-bold">
                               +12
                           </div>
                       </div>
                   </div>

                   <button className="w-full py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-bold hover:bg-gray-200 dark:hover:bg-[#27272a] transition-colors">
                       Manage Access
                   </button>
               </div>

           </div>

       </div>
    </div>
  );
};
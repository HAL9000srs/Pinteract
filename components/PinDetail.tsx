import React from 'react';
import { PinData } from '../types';
import { Share, Download, Bookmark, Send, ChevronLeft } from 'lucide-react';

interface PinDetailProps {
  pin: PinData;
  onBack: () => void;
}

export const PinDetail: React.FC<PinDetailProps> = ({ pin, onBack }) => {
  // Use screenshot data if it's a generated pin, otherwise use pin data for title
  const title = pin.title.startsWith("Pin Title") ? "Sunrise over the Dolomites, Italy" : pin.title;
  const description = "Captured during a chilly morning hike. The fog and light created a truly magical atmosphere. Shot on Sony A7IV with a 24-70mm lens.";
  const authorName = "Alex Chen";

  return (
    <div className="w-full flex flex-col items-center justify-start p-4 animate-in fade-in zoom-in duration-300">
       
       {/* Mobile Back Button */}
       <div className="w-full max-w-[1200px] mb-4 flex items-center md:hidden">
         <button onClick={onBack} className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
            <ChevronLeft className="w-6 h-6 mr-1" />
            Back
         </button>
       </div>

       <div className="bg-white dark:bg-[#18181b] rounded-[32px] shadow-2xl overflow-hidden w-full max-w-[1200px] flex flex-col md:flex-row border border-gray-200 dark:border-gray-800">
         {/* Left Side - Image */}
         <div className="w-full md:w-1/2 bg-gray-100 dark:bg-black relative group flex items-center justify-center">
            {/* Desktop Back Overlay */}
            <button 
                onClick={onBack}
                className="absolute top-4 left-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 hidden md:block"
                title="Go Back"
            >
                <ChevronLeft size={24} />
            </button>

            <img 
              src={pin.imageUrl} 
              alt={title} 
              className="w-full h-auto max-h-[85vh] object-contain md:object-cover"
            />
         </div>

         {/* Right Side - Details */}
         <div className="w-full md:w-1/2 flex flex-col h-auto md:h-[85vh]">
            <div className="p-6 md:p-10 flex flex-col h-full overflow-y-auto no-scrollbar">
                {/* Action Bar */}
                <div className="flex items-center justify-between mb-8">
                <div className="flex space-x-3">
                    <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-[#27272a] rounded-full font-medium text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#3f3f46] transition-colors">
                        <Bookmark className="w-5 h-5 mr-2" />
                        Save
                    </button>
                    <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-[#27272a] rounded-full font-medium text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#3f3f46] transition-colors">
                        <Share className="w-5 h-5 mr-2" />
                        Share
                    </button>
                </div>
                <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-[#27272a] rounded-full font-medium text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#3f3f46] transition-colors">
                    <Download className="w-5 h-5 mr-2" />
                    Download
                </button>
                </div>

                {/* Title & Description */}
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                    {title}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                    {description}
                </p>

                {/* Author */}
                <div className="flex items-center mb-8 border-b border-gray-200 dark:border-gray-800 pb-8">
                <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${authorName}`} alt="avatar" className="w-full h-full" />
                </div>
                <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{authorName}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">12 hours ago</p>
                </div>
                <button className="ml-auto px-6 py-3 bg-gray-100 dark:bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-200 transition-colors">
                    Follow
                </button>
                </div>

                {/* Comments */}
                <div className="mb-6">
                <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-6">Comments (124)</h3>
                
                <div className="space-y-6">
                    <Comment 
                        author="Sarah J." 
                        text="Absolutely stunning capture! The colors are incredible." 
                        seed="Sarah"
                    />
                    <Comment 
                        author="Mike_R" 
                        text="Incredible light. Is this a single exposure?" 
                        seed="Mike"
                    />
                    <Comment 
                        author="Wanderlust21" 
                        text="Adding this to my bucket list! Great shot." 
                        seed="Wander"
                    />
                </div>
                </div>

                {/* Input & Tags */}
                <div className="mt-auto">
                    <div className="flex items-center gap-3 mb-8 pt-4">
                        <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex-shrink-0 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Me" alt="me" />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Add a comment..." 
                            className="flex-1 bg-gray-100 dark:bg-[#27272a] border-none rounded-full px-5 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 outline-none placeholder-gray-500"
                        />
                        <button className="p-3 bg-gray-200 dark:bg-[#3f3f46] rounded-full hover:bg-gray-300 dark:hover:bg-[#52525b] transition-colors text-gray-900 dark:text-white">
                            <Send className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-2">
                         <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Related Tags</h4>
                         <div className="flex flex-wrap gap-2">
                            {['Photography', 'Nature', 'Landscape', 'Mountains', 'Travel', 'Dolomites', 'Italy', 'Sunrise', 'Fog'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-gray-100 dark:bg-[#27272a] text-gray-600 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-[#3f3f46] cursor-pointer transition-colors font-medium">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
         </div>
       </div>
    </div>
  );
};

const Comment = ({ author, text, seed }: { author: string, text: string, seed: string }) => (
  <div className="flex gap-4">
     <div className={`w-10 h-10 bg-gray-700 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold overflow-hidden`}>
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} alt={author} />
     </div>
     <div>
        <p className="text-base text-gray-900 dark:text-gray-200">
           <span className="font-semibold mr-2 text-gray-900 dark:text-white">{author}</span>
           {text}
        </p>
     </div>
  </div>
);
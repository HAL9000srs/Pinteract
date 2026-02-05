import React, { useState, useEffect } from 'react';
import { X, Lock, UserPlus } from 'lucide-react';

interface CreateBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateBoardModal: React.FC<CreateBoardModalProps> = ({ isOpen, onClose }) => {
  const [isSecret, setIsSecret] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Handle animation states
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
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className={`bg-white dark:bg-[#1f1f1f] w-full max-w-[540px] rounded-3xl shadow-2xl relative flex flex-col overflow-hidden transition-all duration-300 transform border border-transparent dark:border-gray-800 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-center relative py-6 px-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Create board</h2>
            <button 
                onClick={onClose}
                className="absolute right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
                <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
            </button>
        </div>

        {/* Body */}
        <div className="px-6 md:px-8 pb-8 flex flex-col gap-6">
            
            {/* Name Input */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-900 dark:text-white ml-1">Name</label>
                <input 
                    type="text" 
                    placeholder='Like "Places to Go" or "Recipes to Make"'
                    className="w-full bg-transparent border border-gray-300 dark:border-gray-600 rounded-2xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] focus:border-transparent outline-none transition-all"
                />
            </div>

            {/* Collaborators Input */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-900 dark:text-white ml-1">Collaborators</label>
                <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <UserPlus size={20} />
                    </div>
                    <input 
                        type="text" 
                        placeholder='Add names or email addresses'
                        className="w-full bg-transparent border border-gray-300 dark:border-gray-600 rounded-2xl pl-12 pr-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            {/* Secret Toggle */}
            <div className="flex items-start justify-between mt-2 p-1">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                             <Lock size={14} className="text-gray-900 dark:text-white" />
                        </div>
                         <h3 className="font-bold text-gray-900 dark:text-white text-base">Keep this board secret</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 pl-9">Only you and collaborators can see it.</p>
                </div>
                
                {/* Custom Toggle Switch */}
                <button 
                    onClick={() => setIsSecret(!isSecret)}
                    className={`w-12 h-7 rounded-full transition-colors duration-200 ease-in-out relative shrink-0 ml-4 cursor-pointer border-2 border-transparent ${isSecret ? 'bg-black dark:bg-white' : 'bg-gray-300 dark:bg-gray-600'}`}
                >
                    <span className={`block w-5 h-5 bg-white dark:bg-black rounded-full shadow-sm transition-transform duration-200 absolute top-0.5 ${isSecret ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-3 mt-4">
                 <button 
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                 >
                    Cancel
                 </button>
                 <button 
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full font-bold text-white bg-[#00B5FF] hover:bg-[#009bd9] transition-colors shadow-lg shadow-blue-500/20"
                 >
                    Create
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
};
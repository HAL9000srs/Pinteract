import React, { useState } from 'react';
import { Upload, ChevronDown, Link, Sun, Moon, Info, ArrowLeft, MoreHorizontal } from 'lucide-react';

interface CreatePinPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onNavigate: (view: any) => void;
}

export const CreatePinPage: React.FC<CreatePinPageProps> = ({ isDarkMode, toggleTheme, onNavigate }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1115] text-gray-900 dark:text-white font-sans transition-colors duration-200">
      {/* Custom Header for Creator Flow */}
      <nav className="border-b border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f1115]">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4">
                 <div className="w-9 h-9 bg-pinterest-red dark:bg-[#00B5FF] rounded-full flex items-center justify-center text-white font-bold text-lg cursor-pointer" onClick={() => onNavigate('home')}>
                    <span className="pb-1">P</span>
                 </div>
                 <span className="font-bold text-lg tracking-tight hidden md:block">Pin Creator</span>
            </div>

            <div className="hidden md:flex items-center gap-8 font-medium text-gray-500 dark:text-gray-400">
                <button onClick={() => onNavigate('home')} className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</button>
                <button onClick={() => onNavigate('home')} className="hover:text-gray-900 dark:hover:text-white transition-colors">Explore</button>
                <button className="text-gray-900 dark:text-white border-b-2 border-black dark:border-white pb-6 mt-6">Create</button>
                <button className="hover:text-gray-900 dark:hover:text-white transition-colors">Drafts</button>
            </div>

            <div className="flex items-center gap-4">
                 <button className="px-6 py-2.5 bg-[#00B5FF] hover:bg-[#009bd9] text-white rounded-full font-bold transition-all text-sm">
                    Save
                 </button>
                 <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden cursor-pointer" onClick={() => onNavigate('profile')}>
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
                 </div>
            </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-10 pb-24">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-bold">Create a new Pin</h1>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Info size={16} />
                <span className="hidden sm:inline">Your pin will be public unless you choose a private board.</span>
            </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* Left Column: Upload Area */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
                <div 
                    className={`relative h-[500px] md:h-[560px] rounded-[32px] border-2 border-dashed flex flex-col items-center justify-center text-center p-8 transition-colors
                    ${dragActive 
                        ? 'border-[#00B5FF] bg-blue-50 dark:bg-blue-900/10' 
                        : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-[#18181b]'}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    {selectedFile ? (
                        <div className="relative w-full h-full">
                            <img 
                                src={URL.createObjectURL(selectedFile)} 
                                alt="Preview" 
                                className="w-full h-full object-cover rounded-2xl"
                            />
                            <button 
                                onClick={() => setSelectedFile(null)}
                                className="absolute top-4 right-4 p-2 bg-white dark:bg-black rounded-full shadow-lg hover:scale-110 transition-transform"
                            >
                                <ArrowLeft size={20} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="w-12 h-12 mb-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300">
                                <Upload size={24} />
                            </div>
                            <p className="text-lg font-medium mb-2 px-8">Drag and drop or click to upload</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[280px]">
                                Recommendation: Use high-quality .jpg files less than 20MB or .mp4 files less than 2GB.
                            </p>
                            
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                onChange={handleChange}
                                accept="image/*,video/*"
                            />
                            <label 
                                htmlFor="file-upload"
                                className="px-6 py-3 bg-gray-200 dark:bg-[#27272a] hover:bg-gray-300 dark:hover:bg-[#3f3f46] text-gray-900 dark:text-white font-bold rounded-full cursor-pointer transition-colors"
                            >
                                Choose File
                            </label>
                        </>
                    )}
                </div>
            </div>

            {/* Right Column: Form */}
            <div className="flex-1 space-y-8">
                
                {/* Board Selector */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Select a Board</label>
                    <div className="relative cursor-pointer group">
                        <select className="w-full appearance-none bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#00B5FF] outline-none cursor-pointer hover:border-gray-400 dark:hover:border-gray-600 transition-colors">
                            <option>Choose a board</option>
                            <option>Design Inspiration</option>
                            <option>Travel Plans</option>
                            <option>Photography</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                            <ChevronDown size={20} />
                        </div>
                    </div>
                </div>

                {/* Title */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Pin Title</label>
                    <input 
                        type="text" 
                        placeholder="Add your title"
                        className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] outline-none transition-all"
                    />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Description</label>
                    <textarea 
                        rows={6}
                        placeholder="Tell everyone what your Pin is about"
                        className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] outline-none transition-all resize-none"
                    />
                </div>

                {/* Alt Text */}
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Alt Text</label>
                        <span className="text-xs text-gray-500">Optional</span>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Describe the image content"
                        className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] outline-none transition-all"
                    />
                </div>

                {/* Destination Link */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Destination Link</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                            <Link size={18} />
                        </div>
                        <input 
                            type="url" 
                            placeholder="Add a link"
                            className="w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-xl pl-12 pr-4 py-3.5 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-[#00B5FF] outline-none transition-all"
                        />
                    </div>
                </div>

            </div>
        </div>

      </main>
      
      {/* Theme Toggle */}
      <div className="fixed bottom-6 left-6 z-50">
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
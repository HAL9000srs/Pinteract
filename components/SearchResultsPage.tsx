import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, User, X, ChevronDown, ChevronRight, 
  Palette, Image as ImageIcon, Shield, Layout as LayoutIcon, Clock, 
  Sun, Moon, Filter 
} from 'lucide-react';
import { PinGrid } from './PinGrid';
import { PinData } from '../types';

interface SearchResultsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onNavigate: (view: any) => void;
}

// Mock data for search results
const searchResults: PinData[] = [
  { id: 's1', title: 'Concrete Brutalism', author: 'Arch Digest', imageUrl: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 800 },
  { id: 's2', title: 'Minimalist Chair', author: 'Design Milk', imageUrl: 'https://images.unsplash.com/photo-1503602642458-2321114458ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
  { id: 's3', title: 'Glass Skyscraper', author: 'Urban Lens', imageUrl: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 900 },
  { id: 's4', title: 'Light & Shadow', author: 'Studio Void', imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
  { id: 's5', title: 'Spiral Staircase', author: 'Geometry', imageUrl: 'https://images.unsplash.com/photo-1516216628859-9bccecab13ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 700 },
  { id: 's6', title: 'Wooden Curve', author: 'Organic Arch', imageUrl: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 800 },
  { id: 's7', title: 'Modern Facade', author: 'City Scapes', imageUrl: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 500 },
  { id: 's8', title: 'Interior Void', author: 'Space', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', height: 600 },
];

export const SearchResultsPage: React.FC<SearchResultsPageProps> = ({ isDarkMode, toggleTheme, onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  // Handlers
  const handlePinClick = (pin: PinData) => {
    // For demo, just log or simple alert
    console.log("Clicked pin:", pin.title);
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-white font-sans transition-colors duration-200">
      
      {/* 1. Header Navigation (ImageHub style) */}
      <nav className="border-b border-white/5 bg-[#0f1115]">
        <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-8">
                 <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
                     <div className="w-8 h-8 bg-[#00B5FF] rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
                        <Palette size={18} className="text-white" />
                     </div>
                     <span className="font-bold text-xl tracking-tight">ImageHub</span>
                 </div>

                 <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
                     <button className="text-white hover:text-[#00B5FF] transition-colors">Explore</button>
                     <button className="hover:text-[#00B5FF] transition-colors">Bookmarks</button>
                     <button className="hover:text-[#00B5FF] transition-colors">Upload</button>
                 </div>
            </div>

            <div className="flex items-center gap-4">
                 <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                 </button>
                 <button className="p-2 text-gray-400 hover:text-white transition-colors">
                    <User size={20} />
                 </button>
                 <div className="w-9 h-9 rounded-full bg-yellow-200 overflow-hidden cursor-pointer border border-white/10" onClick={() => onNavigate('profile')}>
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
                 </div>
            </div>
        </div>
      </nav>

      {/* 2. Search Context Bar */}
      <div className="bg-[#15171c] border-b border-white/5 py-8 px-6">
          <div className="max-w-[1800px] mx-auto">
              {/* Search Input */}
              <div className="relative max-w-3xl mb-8">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Search size={20} />
                  </div>
                  <input 
                    type="text" 
                    defaultValue="Modern Architecture"
                    className="w-full bg-[#0f1115] border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-[#00B5FF] focus:ring-1 focus:ring-[#00B5FF] transition-all text-lg"
                  />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 p-1 bg-gray-700/50 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
                      <X size={14} />
                  </button>
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-3">
                  {['All', 'Modern Architecture', 'Dark Aesthetics', 'UI Design', 'Photography', 'Minimalism', 'Interior Design', 'Nature'].map((filter) => (
                      <button 
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                            filter === 'All' 
                            ? 'bg-[#00B5FF] text-white shadow-lg shadow-blue-500/20' 
                            : 'bg-[#1e2025] text-gray-400 hover:bg-[#25282e] hover:text-white border border-white/5'
                        }`}
                      >
                          {filter}
                      </button>
                  ))}
              </div>
          </div>
      </div>

      {/* 3. Main Content: Sidebar + Grid */}
      <div className="max-w-[1800px] mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
              <div className="mb-6">
                  <h2 className="text-xl font-bold mb-1">Filters</h2>
                  <p className="text-sm text-gray-500">Refine your results</p>
              </div>

              <div className="space-y-4">
                  <FilterAccordion icon={<Palette size={18} />} label="Color Palette" isOpen={true} isColorPicker />
                  <FilterAccordion icon={<ImageIcon size={18} />} label="Image Type" />
                  <FilterAccordion icon={<Shield size={18} />} label="License" />
                  <FilterAccordion icon={<LayoutIcon size={18} />} label="Orientation" />
                  <FilterAccordion icon={<Clock size={18} />} label="Upload Date" />
              </div>

              <button className="w-full py-3.5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all text-sm font-medium mt-8">
                  Clear all filters
              </button>
          </aside>

          {/* Results Grid */}
          <main className="flex-1 min-w-0">
             <PinGrid pins={searchResults} onPinClick={handlePinClick} />
          </main>

      </div>

      {/* Theme Toggle (Respecting existing app pattern) */}
      <div className="fixed bottom-6 left-6 z-50">
        <button 
          onClick={toggleTheme}
          className="p-3 bg-[#1f1f1f] rounded-full shadow-lg border border-gray-800 text-white hover:scale-110 transition-transform"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

    </div>
  );
};

const FilterAccordion = ({ icon, label, isOpen: defaultOpen = false, isColorPicker }: { icon: React.ReactNode, label: string, isOpen?: boolean, isColorPicker?: boolean }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border-b border-white/5 pb-4">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-2 text-gray-300 hover:text-white transition-colors"
            >
                <div className="flex items-center gap-3">
                    <span className="text-gray-500">{icon}</span>
                    <span className="font-medium text-sm">{label}</span>
                </div>
                {isOpen ? <ChevronDown size={16} className="text-gray-500" /> : <ChevronRight size={16} className="text-gray-500" />}
            </button>
            
            {isOpen && (
                <div className="mt-3 pl-8">
                    {isColorPicker ? (
                         <div className="bg-[#1e2025] p-1 rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#25282e] transition-colors border border-white/5">
                             <div className="flex items-center gap-3 px-3 py-2">
                                 <div className="flex -space-x-1">
                                     <div className="w-4 h-4 rounded-full bg-[#00B5FF]"></div>
                                     <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                                     <div className="w-4 h-4 rounded-full bg-green-500"></div>
                                 </div>
                                 <span className="text-sm text-[#00B5FF] font-medium">Color Palette</span>
                             </div>
                             <div className="pr-3">
                                 <ChevronRight size={14} className="text-[#00B5FF]" />
                             </div>
                         </div>
                    ) : (
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="w-4 h-4 rounded border border-gray-600 group-hover:border-[#00B5FF] flex items-center justify-center"></div>
                                <span className="text-sm text-gray-400 group-hover:text-white">Option 1</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="w-4 h-4 rounded border border-gray-600 group-hover:border-[#00B5FF] flex items-center justify-center"></div>
                                <span className="text-sm text-gray-400 group-hover:text-white">Option 2</span>
                            </label>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
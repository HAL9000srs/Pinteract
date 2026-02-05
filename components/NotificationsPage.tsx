import React from 'react';
import { Heart, UserPlus, Download, MessageCircle, MoreHorizontal, Layers } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  return (
    <div className="flex w-full max-w-7xl mx-auto gap-10 px-4 md:px-8 py-6 animate-in fade-in duration-300">
      
      {/* Main Notifications Feed */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
            <button className="text-[#00B5FF] font-medium text-sm hover:underline">Mark all as read</button>
        </div>

        {/* Filters */}
        <div className="flex gap-8 border-b border-gray-200 dark:border-gray-800 mb-8">
            <button className="pb-3 border-b-2 border-[#00B5FF] text-gray-900 dark:text-white font-semibold">All</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 font-medium transition-colors">Mentions</button>
            <button className="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 font-medium transition-colors">Updates</button>
        </div>

        {/* Section: Today */}
        <div className="mb-10">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today</h3>
            <div className="space-y-2">
                <NotificationItem 
                    type="like"
                    user="Sarah Miller"
                    action='liked your pin "Minimalist Living Room"'
                    time="2 hours ago"
                    avatarSeed="Sarah"
                    image="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                />
                <NotificationItem 
                    type="follow"
                    user="David Chen"
                    action="started following you"
                    time="5 hours ago"
                    avatarSeed="David"
                    hasFollowBack
                />
                <NotificationItem 
                    type="save"
                    user="Elena Rodriguez"
                    action='saved your image to "Design Inspiration"'
                    time="8 hours ago"
                    avatarSeed="Elena"
                    image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                />
            </div>
        </div>

        {/* Section: This Week */}
        <div className="mb-10">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">This Week</h3>
            <div className="space-y-2">
                 <NotificationItem 
                    type="like"
                    user="Marc Jacobs"
                    action='and 3 others liked your pin "Street Photography"'
                    time="2 days ago"
                    avatarSeed="Marc"
                    image="https://images.unsplash.com/photo-1555685812-4b943f3db9f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                />
                <NotificationItem 
                    type="comment"
                    user="Chloe Smith"
                    action='commented: "Absolutely stunning composition!"'
                    time="4 days ago"
                    avatarSeed="Chloe"
                    image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                />
            </div>
        </div>

        {/* Section: Earlier */}
        <div className="mb-10">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Earlier</h3>
            <div className="space-y-2">
                 <NotificationItem 
                    type="milestone"
                    user=""
                    action='Your post "Coffee Shop Vibes" reached 1,000 saves!'
                    time="1 week ago"
                    avatarSeed="System"
                    image="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                    isSystem
                />
                 <NotificationItem 
                    type="like"
                    user="Alex Thompson"
                    action='liked your pin "Workspace Setup"'
                    time="10 days ago"
                    avatarSeed="Alex"
                    image="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                />
            </div>
        </div>

      </div>

      {/* Right Sidebar */}
      <div className="w-80 flex-shrink-0 hidden lg:block space-y-6">
          
          {/* You Might Like */}
          <div className="bg-gray-50 dark:bg-[#18181b] rounded-2xl p-5 border border-gray-200 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">You might like</h3>
              <div className="space-y-4">
                  <SuggestionItem name="Aesthetic Studio" subtitle="Design • Photography" seed="Aesthetic" />
                  <SuggestionItem name="Urban Nomad" subtitle="Travel • Lifestyle" seed="Urban" />
              </div>
          </div>

          {/* Trending Tags */}
          <div className="bg-gray-50 dark:bg-[#18181b] rounded-2xl p-5 border border-gray-200 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Trending Tags</h3>
              <div className="flex flex-wrap gap-2">
                  {['#minimalism', '#wabisabi', '#ios18', '#archviz', '#photography', '#uxdesign'].map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-gray-200 dark:bg-[#27272a] text-xs font-medium text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-300 dark:hover:bg-[#3f3f46] cursor-pointer transition-colors">
                          {tag}
                      </span>
                  ))}
              </div>
          </div>

      </div>

    </div>
  );
};

const NotificationItem = ({ 
    type, user, action, time, avatarSeed, image, hasFollowBack, isSystem 
}: { 
    type: string, user: string, action: string, time: string, avatarSeed: string, image?: string, hasFollowBack?: boolean, isSystem?: boolean 
}) => {
    return (
        <div className="flex items-start p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors cursor-pointer group">
            {/* Avatar */}
            <div className="relative flex-shrink-0 mr-4">
                {isSystem ? (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00B5FF] to-[#0090FF] flex items-center justify-center text-white">
                        <Layers size={24} />
                    </div>
                ) : (
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`} alt={user} className="w-full h-full object-cover" />
                    </div>
                )}
                
                {/* Icon Badge */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-[#18181b] text-white text-[10px]">
                    {type === 'like' && <div className="w-full h-full bg-red-500 rounded-full flex items-center justify-center"><Heart size={12} fill="currentColor" /></div>}
                    {type === 'follow' && <div className="w-full h-full bg-[#00B5FF] rounded-full flex items-center justify-center"><UserPlus size={12} /></div>}
                    {type === 'save' && <div className="w-full h-full bg-black dark:bg-gray-600 rounded-full flex items-center justify-center"><Download size={12} /></div>}
                    {type === 'comment' && <div className="w-full h-full bg-green-500 rounded-full flex items-center justify-center"><MessageCircle size={12} /></div>}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-gray-900 dark:text-white text-sm leading-relaxed">
                    {!isSystem && <span className="font-bold">{user}</span>} {action}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 font-medium">{time}</p>
            </div>

            {/* Action / Thumbnail */}
            <div className="ml-4 flex-shrink-0">
                {image && (
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 border border-gray-100 dark:border-gray-800">
                        <img src={image} alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                )}
                {hasFollowBack && (
                    <button className="px-4 py-2 bg-[#00B5FF] hover:bg-[#009bd9] text-white text-xs font-bold rounded-full transition-colors">
                        Follow Back
                    </button>
                )}
            </div>
        </div>
    );
};

const SuggestionItem = ({ name, subtitle, seed }: { name: string, subtitle: string, seed: string }) => (
    <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`} alt={name} className="w-full h-full object-cover" />
             </div>
             <div>
                 <h4 className="font-bold text-gray-900 dark:text-white text-sm">{name}</h4>
                 <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
             </div>
        </div>
        <button className="text-[#00B5FF] text-xs font-bold hover:underline">Follow</button>
    </div>
);
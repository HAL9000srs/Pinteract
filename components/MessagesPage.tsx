import React from 'react';
import { 
  Edit, Inbox, Star, Send, File, Trash2, 
  Video, Phone, Info, Plus, Image as ImageIcon, 
  Smile, Send as SendIcon, Check, MoreVertical 
} from 'lucide-react';

export const MessagesPage: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-80px)] md:h-[calc(100vh-96px)] w-full bg-white dark:bg-[#111111] overflow-hidden rounded-t-none md:rounded-t-2xl border-t border-l-0 md:border-l border-gray-200 dark:border-gray-800 shadow-sm animate-in fade-in duration-300">
      
      {/* Left Sidebar - Chat List */}
      <div className="w-80 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111111] flex flex-col hidden md:flex">
         {/* Header */}
         <div className="p-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h2>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-[#252525] rounded-full text-[#00B5FF] transition-colors">
                <Edit size={20} />
            </button>
         </div>

         {/* Navigation Items */}
         <div className="px-3 mb-6 space-y-1">
             <SidebarItem icon={<Inbox size={20} />} label="Inbox" count={12} active />
             <SidebarItem icon={<Star size={20} />} label="Starred" />
             <SidebarItem icon={<Send size={20} />} label="Sent" />
             <SidebarItem icon={<File size={20} />} label="Drafts" />
             <SidebarItem icon={<Trash2 size={20} />} label="Trash" />
         </div>

         {/* Recent Chats */}
         <div className="flex-1 overflow-y-auto no-scrollbar">
             <div className="px-5 mb-3">
                 <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Recent Chats</h3>
             </div>
             <div>
                 <ChatItem 
                    name="Alex Rivera" 
                    message="That image looks amazing! Where..." 
                    time="2m" 
                    avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                    active
                 />
                 <ChatItem 
                    name="Jordan Smith" 
                    message="I added those to the travel board." 
                    time="1h" 
                    avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                 />
                 <ChatItem 
                    name="Design Group" 
                    message="Sam: Check out this new color p..." 
                    time="3h" 
                    avatar="group"
                 />
             </div>
         </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-50 dark:bg-[#0c0c0c] relative w-full">
         
         {/* Chat Header */}
         <div className="h-20 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111111] flex items-center justify-between px-6 shrink-0">
             <div className="flex items-center gap-4">
                 <div className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Alex" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-[#111111] rounded-full"></div>
                 </div>
                 <div>
                     <h3 className="font-bold text-gray-900 dark:text-white">Alex Rivera</h3>
                     <p className="text-xs text-green-500 font-medium">Online</p>
                 </div>
             </div>
             
             <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                 <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-[#252525] rounded-full transition-colors">
                     <Video size={20} />
                 </button>
                 <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-[#252525] rounded-full transition-colors">
                     <Phone size={20} />
                 </button>
                 <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-[#252525] rounded-full transition-colors">
                     <Info size={20} />
                 </button>
             </div>
         </div>

         {/* Messages Area */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f9fafb] dark:bg-[#0c0c0c]">
             <div className="flex justify-center mb-4">
                 <span className="bg-gray-200 dark:bg-[#252525] text-gray-600 dark:text-gray-400 text-xs font-semibold px-3 py-1 rounded-full">TODAY</span>
             </div>

             <Message 
                isMe={false} 
                avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                text="Hey! I saw your new travel photography collection."
                time="10:42 AM"
             />
             
             <Message 
                isMe={false} 
                avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                text="That image looks amazing! Where is it from? The lighting in the mountains is just perfect."
                time="10:43 AM"
             />

             <Message 
                isMe={true} 
                avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                text="Thanks Alex! It's from my trip to the Dolomites last month."
                time="10:45 AM"
             />

             <Message 
                isMe={true} 
                avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                text="I spent about 4 hours waiting for that specific sunset glow. Glad you liked it!"
                time="10:46 AM"
             />

             <Message 
                isMe={false} 
                avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                text="Wow, the dedication paid off! Do you have more from that series? I'd love to see the rest."
                time="10:48 AM"
             />
         </div>

         {/* Input Area */}
         <div className="p-4 bg-white dark:bg-[#111111] border-t border-gray-200 dark:border-gray-800">
             <div className="bg-gray-100 dark:bg-[#252525] rounded-3xl p-2 flex items-center gap-2">
                 <button className="p-2 hover:bg-gray-200 dark:hover:bg-[#353535] rounded-full text-gray-500 dark:text-gray-400 transition-colors">
                     <Plus size={20} />
                 </button>
                 <button className="p-2 hover:bg-gray-200 dark:hover:bg-[#353535] rounded-full text-gray-500 dark:text-gray-400 transition-colors">
                     <ImageIcon size={20} />
                 </button>
                 
                 <input 
                    type="text" 
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white px-2 placeholder-gray-500"
                 />
                 
                 <button className="p-2 hover:bg-gray-200 dark:hover:bg-[#353535] rounded-full text-gray-500 dark:text-gray-400 transition-colors">
                     <Smile size={20} />
                 </button>
                 
                 <button className="p-2.5 bg-[#00B5FF] hover:bg-[#009bd9] rounded-xl text-white shadow-md transition-colors">
                     <SendIcon size={18} className="ml-0.5" />
                 </button>
             </div>
         </div>

      </div>
    </div>
  );
};

// Subcomponents

const SidebarItem = ({ icon, label, count, active }: { icon: React.ReactNode, label: string, count?: number, active?: boolean }) => (
    <div className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${
        active 
        ? 'bg-[#00B5FF]/10 text-[#00B5FF] border border-[#00B5FF]/20' 
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#252525]'
    }`}>
        <div className="flex items-center gap-3 font-medium">
            {icon}
            <span>{label}</span>
        </div>
        {count && (
            <span className="text-xs font-bold">{count} unread</span>
        )}
    </div>
);

const ChatItem = ({ name, message, time, avatar, active }: { name: string, message: string, time: string, avatar: string, active?: boolean }) => (
    <div className={`flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] cursor-pointer transition-colors border-l-4 ${active ? 'bg-gray-100 dark:bg-[#1a1a1a] border-[#00B5FF]' : 'border-transparent'}`}>
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden shrink-0">
            {avatar === 'group' ? (
                 <div className="w-full h-full bg-gray-700 flex items-center justify-center text-white text-xs">Grp</div>
            ) : (
                <img src={avatar} alt={name} className="w-full h-full object-cover" />
            )}
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-baseline mb-1">
                <h4 className={`font-semibold text-sm truncate ${active ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>{name}</h4>
                <span className={`text-xs ${active ? 'text-[#00B5FF]' : 'text-gray-500'}`}>{time}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{message}</p>
        </div>
    </div>
);

const Message = ({ isMe, text, time, avatar }: { isMe: boolean, text: string, time: string, avatar: string }) => (
    <div className={`flex gap-3 max-w-[80%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}>
        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 self-end mb-1">
            <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
            <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed ${
                isMe 
                ? 'bg-[#00B5FF] text-white rounded-br-sm' 
                : 'bg-[#2a2a2a] text-gray-200 rounded-bl-sm border border-gray-700'
            }`}>
                {text}
            </div>
            <div className="flex items-center gap-1 mt-1 px-1">
                <span className="text-[10px] text-gray-400">{time}</span>
                {isMe && <CheckCheck size={12} className="text-[#00B5FF]" />}
            </div>
        </div>
    </div>
);

// Helper Icon component
const CheckCheck = ({ size, className }: { size: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 6 7 17l-5-5"/>
      <path d="m22 10-7.5 7.5L13 16"/>
    </svg>
);
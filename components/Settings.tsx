import React from 'react';
import { User, Shield, Bell, Lock, LogOut, Settings as SettingsIcon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto py-8 gap-8 px-4 animate-in fade-in duration-500">
      {/* Settings Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0 flex flex-col gap-6">
        <div className="flex items-center gap-3 mb-2 px-2">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
                <span className="font-semibold text-gray-900 dark:text-white text-sm">Alex Rivers</span>
                <span className="text-gray-500 dark:text-gray-400 text-xs">@alex_rivers_99</span>
            </div>
        </div>

        <nav className="flex flex-col gap-1">
            <NavItem icon={<User size={18} />} label="Edit Profile" active />
            <NavItem icon={<SettingsIcon size={18} />} label="Account Management" />
            <NavItem icon={<Shield size={18} />} label="Privacy & Data" />
            <NavItem icon={<Bell size={18} />} label="Notifications" />
            <NavItem icon={<Lock size={18} />} label="Security" />
        </nav>
        
        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
            <button className="flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg w-full transition-colors text-sm font-medium">
                <LogOut size={18} />
                Log out
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Edit Profile</h1>
            <p className="text-gray-500 dark:text-gray-400">Manage your public profile and personal information.</p>
        </div>

        {/* Profile Photo Card */}
        <div className="bg-white dark:bg-[#18181b] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shrink-0">
                     <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Profile Photo</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-0">Update your photo to be recognized across the platform.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-[#0095f6] hover:bg-[#0081d6] text-white rounded-lg font-medium text-sm transition-colors">Change Photo</button>
                    <button className="px-4 py-2 bg-gray-100 dark:bg-[#27272a] hover:bg-gray-200 dark:hover:bg-[#3f3f46] text-gray-900 dark:text-white rounded-lg font-medium text-sm transition-colors">Remove</button>
                </div>
            </div>
        </div>

        {/* Personal Info Card */}
        <div className="bg-white dark:bg-[#18181b] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <InputGroup label="First Name" defaultValue="Alex" />
                <InputGroup label="Last Name" defaultValue="Rivers" />
            </div>
            <div className="mb-6">
                <InputGroup label="Username" defaultValue="alex_rivers_99" prefix="imageboard.com/" />
            </div>
            <div className="mb-6">
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                 <textarea 
                    className="w-full bg-gray-50 dark:bg-[#27272a] border border-gray-200 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0095f6] focus:border-transparent outline-none min-h-[100px] transition-all"
                    defaultValue="Digital artist and collector of beautiful moments. Exploring the intersection of AI and photography."
                 />
            </div>
            <div className="mb-8">
                 <InputGroup label="Website" defaultValue="https://alexrivers.art" />
            </div>
            <div className="flex justify-end">
                <button className="px-6 py-2.5 bg-[#0095f6] hover:bg-[#0081d6] text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
                    Save Changes
                </button>
            </div>
        </div>
        
        {/* Account Management */}
        <div className="bg-white dark:bg-[#18181b] rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
             <h3 className="font-semibold text-gray-900 dark:text-white mb-6">Account Management</h3>
             
             <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-gray-100 dark:border-gray-800">
                    <div>
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">Email Address</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">alex.rivers@example.com</p>
                    </div>
                    <button className="text-[#0095f6] hover:text-[#0081d6] font-medium text-sm mt-2 sm:mt-0 text-left transition-colors">Change Email</button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-gray-100 dark:border-gray-800">
                    <div>
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">Password</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Last changed 3 months ago</p>
                    </div>
                    <button className="text-[#0095f6] hover:text-[#0081d6] font-medium text-sm mt-2 sm:mt-0 text-left transition-colors">Update Password</button>
                </div>

                 <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div>
                        <h4 className="font-medium text-red-500 text-sm">Delete Account</h4>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Permanently delete your account and all your content.</p>
                    </div>
                    <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-900/10 text-red-500 rounded-lg font-medium text-sm transition-colors mt-2 sm:mt-0 w-fit">Delete Account</button>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) => (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
        active 
        ? 'bg-[#0095f6]/10 text-[#0095f6] dark:text-[#0095f6]' 
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#27272a] hover:text-gray-900 dark:hover:text-white'
    }`}>
        {icon}
        {label}
    </button>
);

const InputGroup = ({ label, defaultValue, prefix }: { label: string, defaultValue: string, prefix?: string }) => (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <div className={`flex items-center bg-gray-50 dark:bg-[#27272a] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#0095f6] transition-all`}>
            {prefix && (
                <span className="pl-3 pr-1 text-gray-500 dark:text-gray-400 text-sm select-none">{prefix}</span>
            )}
            <input 
                type="text" 
                defaultValue={defaultValue} 
                className={`w-full bg-transparent border-none p-3 text-gray-900 dark:text-white focus:ring-0 outline-none ${prefix ? 'pl-0' : ''}`}
            />
        </div>
    </div>
);
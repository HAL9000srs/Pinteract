import React from 'react';
import { Search, Bookmark, Users, CheckCircle, Globe, Sun, Moon, ArrowRight, Instagram, Twitter, Linkedin } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
  onSignUp: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onSignUp, isDarkMode, toggleTheme }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1115] text-gray-900 dark:text-white transition-colors duration-200 font-sans selection:bg-[#00B5FF] selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
                 <div className="w-9 h-9 bg-gradient-to-tr from-[#00B5FF] to-[#0090FF] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">I</div>
                 <span className="font-bold text-xl tracking-tight">IdeaSpark</span>
            </div>

            {/* Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
                <a href="#" className="hover:text-[#00B5FF] transition-colors">Explore</a>
                <a href="#" className="hover:text-[#00B5FF] transition-colors">Features</a>
                <a href="#" className="hover:text-[#00B5FF] transition-colors">Community</a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-4">
                 <button onClick={onLogin} className="text-sm font-medium hover:text-[#00B5FF] transition-colors">Log In</button>
                 <button onClick={onSignUp} className="px-5 py-2.5 bg-[#00B5FF] hover:bg-[#009bd9] text-white rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(0,181,255,0.3)] hover:shadow-[0_0_25px_rgba(0,181,255,0.5)]">
                    Sign up
                 </button>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          {/* Background Blob/Image placeholder */}
          <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-blue-500/5 via-purple-500/5 to-transparent -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
            className="absolute top-0 left-0 w-full h-full object-cover opacity-20 dark:opacity-30 -z-20 mix-blend-overlay dark:mix-blend-color-dodge"
            alt="background"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/80 via-white/50 to-white dark:from-[#0f1115]/80 dark:via-[#0f1115]/50 dark:to-[#0f1115] -z-10"></div>

          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#00B5FF] text-xs font-bold tracking-wide uppercase mb-8 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#00B5FF] animate-pulse"></span>
                  New: AI-Powered Moodboards
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                  Find your next <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B5FF] to-[#00E0FF]">big idea</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed">
                  Discover inspiration from a global community, save your favorite visuals, and collaborate with others on your next creative breakthrough.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={onSignUp} className="px-8 py-4 bg-[#00B5FF] hover:bg-[#009bd9] text-white rounded-full text-base font-bold transition-all shadow-[0_0_20px_rgba(0,181,255,0.4)] hover:shadow-[0_0_30px_rgba(0,181,255,0.6)] flex items-center justify-center gap-2">
                      Get Started <ArrowRight size={18} />
                  </button>
                  <button className="px-8 py-4 bg-transparent border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 rounded-full text-base font-bold transition-all text-gray-900 dark:text-white">
                      Browse Gallery
                  </button>
              </div>

              <div className="mt-16 text-sm font-medium text-gray-500 dark:text-gray-500 uppercase tracking-widest flex flex-col sm:flex-row items-center gap-4 sm:gap-0">
                  Trusted by 2M+ creators at
                  <span className="ml-0 sm:ml-4 font-bold text-gray-400 dark:text-gray-400 flex items-center gap-4">
                    <span>STUDIO</span>
                    <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                    <span>PIXEL</span>
                    <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                    <span>CANVAS</span>
                  </span>
              </div>
          </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-3 gap-8">
              {[
                  { icon: <Search className="w-6 h-6 text-[#00B5FF]" />, title: "Search for ideas", desc: "Explore millions of high-quality images and find exactly what sparks your interest using our intelligent filters." },
                  { icon: <Bookmark className="w-6 h-6 text-[#00B5FF]" />, title: "Save what you love", desc: "Organize your discoveries into beautiful, custom collections. Bookmark your favorite artists and styles in one place." },
                  { icon: <Users className="w-6 h-6 text-[#00B5FF]" />, title: "Collaborate with friends", desc: "Share your boards with your team or friends. Leave comments, react, and refine concepts together in real-time." }
              ].map((feature, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-gray-50 dark:bg-[#15171c] border border-gray-100 dark:border-white/5 hover:border-[#00B5FF]/30 transition-all group duration-300 hover:-translate-y-1">
                      <div className="w-12 h-12 rounded-xl bg-[#00B5FF]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                          {feature.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                  </div>
              ))}
          </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Your creative <br />workspace, <br />reimagined.</h2>
                  <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                      Built for designers, photographers, and visionaries. Our platform provides the cleanest interface for visual discovery without the clutter of traditional social media.
                  </p>
                  <ul className="space-y-4 mb-10">
                      {['No algorithmic distraction', 'High-fidelity image previews', 'Advanced privacy controls'].map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-[#00B5FF] fill-[#00B5FF]/10" />
                              <span className="font-medium text-gray-700 dark:text-gray-300">{item}</span>
                          </div>
                      ))}
                  </ul>
              </div>
              
              <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                  <div className="space-y-4 translate-y-8">
                     <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&q=80" className="rounded-2xl w-full aspect-[4/5] object-cover shadow-2xl transition-transform hover:scale-[1.02]" alt="Creative 1" />
                     <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80" className="rounded-2xl w-full aspect-square object-cover shadow-2xl transition-transform hover:scale-[1.02]" alt="Creative 3" />
                  </div>
                  <div className="space-y-4">
                    <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80" className="rounded-2xl w-full aspect-square object-cover shadow-2xl transition-transform hover:scale-[1.02]" alt="Creative 2" />
                    <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80" className="rounded-2xl w-full aspect-[4/5] object-cover shadow-2xl transition-transform hover:scale-[1.02]" alt="Creative 4" />
                  </div>
              </div>
          </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-[#00B5FF] to-[#0090FF] px-6 py-20 text-center shadow-2xl shadow-blue-500/20">
               <div className="relative z-10 max-w-2xl mx-auto">
                   <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your journey?</h2>
                   <p className="text-white/90 text-lg mb-10">Join millions of creators and find your inspiration today. No credit card required to start exploring.</p>
                   <button onClick={onSignUp} className="px-10 py-4 bg-[#0f1115] text-white rounded-full font-bold text-lg hover:bg-black transition-all hover:scale-105 shadow-xl hover:shadow-2xl">
                       Join IdeaSpark Free
                   </button>
               </div>
               
               {/* Abstract decorative circles */}
               <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
               <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
          </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-[#0f1115]">
          <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-gradient-to-tr from-[#00B5FF] to-[#0090FF] rounded-lg flex items-center justify-center text-white font-bold shadow-md">I</div>
                 <span className="font-bold text-xl tracking-tight">IdeaSpark</span>
                 <p className="hidden md:block text-xs text-gray-500 ml-4 pt-1">Fueling the world's creative fire.</p>
              </div>

              <div className="flex gap-8 text-sm font-medium text-gray-500">
                  <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Help Center</a>
                  <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Blog</a>
              </div>

              <div className="flex gap-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#00B5FF] hover:text-white transition-all">
                    <Twitter size={14} />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#00B5FF] hover:text-white transition-all">
                    <Globe size={14} />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#00B5FF] hover:text-white transition-all">
                    <Instagram size={14} />
                  </a>
              </div>
          </div>
          <div className="text-center pb-8 text-xs text-gray-400">
              © 2024 IdeaSpark Inc. All rights reserved. Crafted for creators everywhere.
          </div>
      </footer>
      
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
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  Home,
  Play,
  User,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LogoIcon } from './LogoIcon';

interface UserDashboardProps {
  onLogout: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ onLogout }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const courses = [
    { id: 1, title: 'Introduction to BPO', progress: 98 },
    { id: 2, title: 'Customer Service Excellence', progress: 50 },
    { id: 3, title: 'Technical Support Basics', progress: 0 },
    { id: 4, title: 'Communication Skills', progress: 0 },
  ];

  return (
    <div className="min-h-screen bg-white flex p-4 md:p-6 font-sans">
      {/* Outer Container */}
      <div className="w-full bg-white rounded-[40px] shadow-2xl flex overflow-hidden border-8 border-white">
        
        {/* Sidebar */}
        <aside className="w-20 bg-white flex flex-col items-center py-8 gap-10 border-r border-gray-100 shrink-0">
          <LogoIcon className="w-10 h-10 mb-4" />

          <nav className="flex flex-col gap-8 flex-grow">
            <SidebarIcon icon={<LayoutDashboard size={24} />} label="Home" />
            <SidebarIcon icon={<BookOpen size={24} />} label="Courses" active />
            <SidebarIcon icon={<Users size={24} />} label="Home" />
            <SidebarIcon icon={<Settings size={24} />} label="Home" />
            <SidebarIcon icon={<Home size={24} />} label="Home" />
            <SidebarIcon icon={<LayoutDashboard size={24} />} label="Home" />
          </nav>

          <button onClick={onLogout} className="text-brand-navy/40 hover:text-brand-lime transition-colors mt-auto">
            <LogOut size={24} />
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Column - Course List & Progress */}
          <div className="w-full md:w-[45%] bg-gradient-to-br from-brand-lime to-brand-navy p-8 flex flex-col gap-6 overflow-y-auto">
            {/* Top Progress Stats */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-4">
                <div className="w-24 h-8 bg-white/20 rounded-lg"></div>
                <div className="w-16 h-8 bg-white/20 rounded-lg"></div>
                <div className="w-16 h-8 bg-white/20 rounded-lg"></div>
              </div>
              
              <div className="flex gap-4">
                <ProgressCircle percentage={98} />
                <ProgressCircle percentage={50} />
              </div>
            </div>

            {/* Course Items */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              className="flex flex-col gap-4"
            >
              {courses.map((course) => (
                <motion.div 
                  key={course.id}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/20 backdrop-blur-md rounded-2xl p-4 flex gap-4 border border-white/10 cursor-pointer"
                >
                  <div className="relative w-32 h-20 bg-brand-navy/40 rounded-xl overflow-hidden shrink-0">
                    <img 
                      src={`https://picsum.photos/seed/course${course.id}/200/120`} 
                      className="w-full h-full object-cover opacity-60"
                      alt={course.title}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Play size={16} className="text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between flex-grow py-1">
                    <div className="h-4 w-3/4 bg-white/30 rounded-full"></div>
                    <div className="h-3 w-1/2 bg-white/20 rounded-full"></div>
                    <div className="h-2 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-brand-lime" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Video Player & Details */}
          <div className="flex-grow bg-white p-8 flex flex-col gap-8 relative overflow-y-auto">
            {/* User Profile Dropdown */}
            <div className="absolute top-6 right-8 z-30">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full bg-brand-lime p-0.5 shadow-lg hover:scale-105 transition-transform"
              >
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alden" 
                  alt="User Profile" 
                  className="w-full h-full rounded-full bg-white"
                />
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-12 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                  >
                    <div className="p-4 bg-gray-50 flex items-center gap-3 border-b border-gray-100">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alden" className="w-10 h-10 rounded-full bg-brand-lime/20" alt="" />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-brand-navy">Alden Recharge</span>
                        <span className="text-[10px] text-gray-400">alden.recharge@dmibpo.com</span>
                      </div>
                    </div>
                    <div className="p-2 flex flex-col">
                      <ProfileMenuItem icon={<User size={16} />} label="Edit Profile" />
                      <ProfileMenuItem icon={<Settings size={16} />} label="Settings" />
                      <ProfileMenuItem icon={<HelpCircle size={16} />} label="Help & Support" />
                      <div className="h-px bg-gray-100 my-1"></div>
                      <ProfileMenuItem icon={<LogOut size={16} />} label="Logout" onClick={onLogout} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Video Player Placeholder */}
            <div className="w-full aspect-video bg-gray-100 rounded-[32px] overflow-hidden shadow-xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Video Content"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-all">
                <button className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                  <Play size={40} className="text-white fill-white ml-2" />
                </button>
              </div>
              {/* Video Controls Mockup */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <div className="h-1 w-full bg-white/30 rounded-full mb-4">
                  <div className="h-full bg-brand-lime w-1/3 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex gap-4">
                    <Play size={16} fill="white" />
                    <span>0:45 / 12:30</span>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-4 h-4 bg-white/50 rounded-sm"></div>
                    <div className="w-4 h-4 bg-white/50 rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Details Placeholders */}
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="h-6 w-12 bg-gray-100 rounded-full"></div>
                <div className="h-6 w-12 bg-gray-100 rounded-full"></div>
                <div className="h-6 w-24 bg-gray-100 rounded-full"></div>
              </div>
              <div className="h-10 w-3/4 bg-gray-100 rounded-xl"></div>
              <div className="flex flex-col gap-3">
                <div className="h-4 w-full bg-gray-50 rounded-full"></div>
                <div className="h-4 w-full bg-gray-50 rounded-full"></div>
                <div className="h-4 w-2/3 bg-gray-50 rounded-full"></div>
              </div>
              <div className="h-12 w-full bg-gray-50 rounded-2xl mt-4"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const SidebarIcon: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className="flex flex-col items-center gap-1 group cursor-pointer">
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-brand-lime text-brand-navy shadow-md' : 'text-brand-navy/40 hover:text-brand-lime hover:bg-brand-lime/10'}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-bold uppercase tracking-tighter ${active ? 'text-brand-lime' : 'text-brand-navy/20 group-hover:text-brand-lime'}`}>
      {label}
    </span>
  </div>
);

const ProgressCircle: React.FC<{ percentage: number }> = ({ percentage }) => (
  <div className="relative w-16 h-16 flex items-center justify-center">
    <svg className="w-full h-full -rotate-90">
      <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
      <circle 
        cx="32" cy="32" r="28" fill="none" stroke="white" strokeWidth="6" 
        strokeDasharray={175.9} 
        strokeDashoffset={175.9 * (1 - percentage / 100)} 
        strokeLinecap="round"
      />
    </svg>
    <span className="absolute text-[10px] font-black text-white">{percentage}%</span>
  </div>
);

const ProfileMenuItem: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-brand-lime/10 text-brand-navy transition-all group"
  >
    <div className="flex items-center gap-3">
      <div className="text-brand-navy/40 group-hover:text-brand-lime transition-colors">
        {icon}
      </div>
      <span className="text-xs font-bold">{label}</span>
    </div>
    <ChevronRight size={14} className="text-brand-navy/20 group-hover:text-brand-lime transition-colors" />
  </button>
);

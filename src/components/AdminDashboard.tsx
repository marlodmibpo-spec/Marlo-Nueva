import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  Home,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { LogoIcon } from './LogoIcon';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const tableData = [
    { id: 1, name: 'Alden Recharge', progress: '58/100', date: 'Feb 27, 2026', status: 'Incomplete', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alden' },
    { id: 2, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 3, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 4, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 5, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 6, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 7, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 8, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 9, name: '', progress: '', date: '', status: '', avatar: '' },
    { id: 10, name: '', progress: '', date: '', status: '', avatar: '' },
  ];

  return (
    <div className="min-h-screen bg-white flex p-4 md:p-6 font-sans">
      {/* Outer Container with Rounded Corners */}
      <div className="w-full bg-gradient-to-br from-brand-lime to-brand-navy rounded-[40px] shadow-2xl flex overflow-hidden border-8 border-white">
        
        {/* Sidebar */}
        <aside className="w-20 bg-white flex flex-col items-center py-8 gap-10 border-r border-gray-100">
          {/* Logo */}
          <LogoIcon className="w-10 h-10 mb-4" />

          {/* Nav Icons */}
          <nav className="flex flex-col gap-8 flex-grow">
            <NavItem icon={<LayoutDashboard size={24} />} label="Home" />
            <NavItem icon={<BookOpen size={24} />} label="Courses" active />
            <NavItem icon={<Users size={24} />} label="Home" />
            <NavItem icon={<Settings size={24} />} label="Home" />
            <NavItem icon={<Home size={24} />} label="Home" />
            <NavItem icon={<LayoutDashboard size={24} />} label="Home" />
          </nav>

          {/* Logout */}
          <button 
            onClick={onLogout}
            className="text-brand-navy/40 hover:text-brand-lime transition-colors mt-auto"
          >
            <LogOut size={24} />
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col p-8 relative">
          {/* Top Profile Header */}
          <div className="absolute top-6 right-8 z-20">
            <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-md">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Admin Profile" 
                className="w-full h-full rounded-full bg-brand-lime/20"
              />
            </div>
          </div>

          {/* Content Card */}
          <div className="flex-grow bg-[#f5f7e6]/90 backdrop-blur-sm rounded-[32px] flex flex-col overflow-hidden shadow-inner">
            {/* Table Header Area (Empty in screenshot) */}
            <div className="h-20 w-full border-b border-brand-lime/20"></div>

            {/* Data Table */}
            <div className="flex-grow p-6 overflow-auto">
              <div className="w-full">
                {/* Table Head */}
                <div className="grid grid-cols-[60px_1.5fr_1fr_1fr_1fr] bg-brand-lime text-brand-navy font-bold text-sm py-3 px-4 rounded-lg mb-4">
                  <div className="flex items-center justify-center">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/30 bg-transparent" />
                  </div>
                  <div>Name</div>
                  <div className="text-center">Progress</div>
                  <div className="text-center">Created Date</div>
                  <div className="text-center">Status</div>
                </div>

                {/* Table Rows */}
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.05
                      }
                    }
                  }}
                  className="flex flex-col gap-3"
                >
                  {tableData.map((row, index) => (
                    <motion.div 
                      key={index} 
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      className={`grid grid-cols-[60px_1.5fr_1fr_1fr_1fr] items-center py-3 px-4 rounded-xl border border-brand-lime/30 transition-all ${row.name ? 'bg-white/80 shadow-sm' : 'bg-white/20 h-14'}`}
                    >
                      <div className="flex items-center justify-center">
                        <input type="checkbox" className="w-4 h-4 rounded border-brand-lime/30" />
                      </div>
                      
                      {row.name ? (
                        <div className="flex items-center gap-3">
                          <img src={row.avatar} alt={row.name} className="w-8 h-8 rounded-full bg-brand-lime/10" />
                          <span className="font-bold text-brand-navy text-sm">{row.name}</span>
                        </div>
                      ) : <div></div>}

                      <div className="text-center">
                        {row.progress && (
                          <span className="inline-block px-4 py-1 rounded-md border border-brand-lime/40 text-xs font-bold text-brand-navy">
                            {row.progress}
                          </span>
                        )}
                      </div>

                      <div className="text-center text-xs font-bold text-brand-navy/70">
                        {row.date}
                      </div>

                      <div className="text-center">
                        {row.status && (
                          <span className="inline-block px-4 py-1 rounded-md border border-brand-lime/40 text-xs font-bold text-brand-navy">
                            {row.status}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Pagination */}
            <div className="p-6 flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-md bg-white/50 text-brand-navy/40 hover:bg-brand-lime hover:text-brand-navy transition-all">
                <ChevronLeft size={16} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-md bg-brand-lime text-brand-navy font-bold text-xs shadow-sm">
                1
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-md bg-white/50 text-brand-navy/40 hover:bg-brand-lime hover:text-brand-navy transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className="flex flex-col items-center gap-1 group cursor-pointer">
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-brand-lime text-brand-navy shadow-md' : 'text-brand-navy/40 hover:text-brand-lime hover:bg-brand-lime/10'}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-bold uppercase tracking-tighter ${active ? 'text-brand-lime' : 'text-brand-navy/20 group-hover:text-brand-lime'}`}>
      {label}
    </span>
  </div>
);

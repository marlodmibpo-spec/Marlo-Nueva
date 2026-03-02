import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import { LogoIcon } from './LogoIcon';

export const Hero: React.FC<{ onSignUp?: () => void }> = ({ onSignUp }) => {
  return (
    <section className="relative w-full min-h-[600px] flex items-center px-6 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="flex flex-col items-start"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0 }
            }}
            className="flex items-center gap-4 mb-2"
          >
            <LogoIcon className="w-24 h-24" />
            <div className="flex flex-col">
              <h1 className="text-6xl font-black text-brand-navy leading-none tracking-tighter">
                Digital<span className="text-brand-navy/90">Minds</span>
              </h1>
              <div className="flex items-center gap-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: 96 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-1 bg-brand-lime"
                ></motion.div>
                <span className="text-5xl font-black text-brand-navy tracking-widest uppercase">Academy</span>
              </div>
            </div>
          </motion.div>
          
          <motion.button 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            onClick={onSignUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 flex items-center gap-3 bg-brand-lime text-white font-black text-2xl px-8 py-4 rounded-xl shadow-xl hover:brightness-105 transition-all group"
          >
            <div className="bg-brand-navy rounded-full p-2 flex items-center justify-center group-hover:bg-brand-navy/80 transition-colors">
              <Play size={24} fill="currentColor" className="text-brand-lime ml-1" />
            </div>
            GET STARTED
          </motion.button>
        </motion.div>
        
        {/* Right Content - Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-[300px] h-[400px] md:w-[500px] md:h-[600px]">
            {/* Background Shape - Replicating the provided gradient with CSS */}
            <div className="absolute inset-0 rounded-[40px] overflow-hidden shadow-2xl bg-gradient-to-b from-brand-lime via-brand-lime/80 to-brand-navy">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.4),transparent)]"></div>
            </div>
            
            {/* Image Container - Using a professional woman in formal attire */}
            <div className="absolute inset-0 overflow-hidden rounded-[40px] flex items-end justify-center">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
                alt="Digital Minds Academy Professional" 
                className="w-full h-full object-cover object-top scale-110 translate-y-4 drop-shadow-2xl brightness-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-lime rounded-full blur-3xl opacity-50 animate-pulse"></div>
          </div>
        </motion.div>
      </div>
      
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-lime/5 -skew-x-12 -z-10"></div>
    </section>
  );
};

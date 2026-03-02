import React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

export const Header: React.FC<{ onSignUp?: () => void; onLogin?: () => void }> = ({ onSignUp, onLogin }) => {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full bg-white border-b border-gray-100 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Logo />
        
        <nav className="hidden md:flex items-center gap-8">
          <motion.button 
            whileHover={{ y: -2 }}
            className="flex items-center gap-1 text-brand-navy font-medium hover:text-brand-lime transition-colors"
          >
            Courses <ChevronDown size={16} />
          </motion.button>
          <motion.button 
            whileHover={{ y: -2 }}
            className="flex items-center gap-1 text-brand-navy font-medium hover:text-brand-lime transition-colors"
          >
            Quiz <ChevronDown size={16} />
          </motion.button>
        </nav>
        
        <div className="flex items-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogin}
            className="text-brand-navy font-semibold hover:text-brand-lime transition-colors"
          >
            Login
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, shadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onSignUp}
            className="bg-brand-lime text-brand-navy font-bold px-6 py-2 rounded-lg hover:brightness-105 transition-all shadow-sm"
          >
            Sign Up
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

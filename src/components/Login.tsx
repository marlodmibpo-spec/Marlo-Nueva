import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { LogoIcon } from './LogoIcon';

interface LoginProps {
  onBackToHome: () => void;
  onSignUp: () => void;
}

export const Login: React.FC<LoginProps> = ({ onBackToHome, onSignUp }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row-reverse min-h-[700px]">
        
        {/* Right Side - Decorative Background (Flipped from SignUp) */}
        <div className="w-full md:w-1/2 relative bg-gradient-to-br from-brand-lime to-brand-navy p-12 overflow-hidden flex items-center justify-center">
          {/* Hexagonal Pattern Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons-login" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                  <path d="M25 0 L50 14.4 L50 43.4 L25 57.8 L0 43.4 L0 14.4 Z" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons-login)" />
            </svg>
          </div>
          
          {/* Floating Hexagons */}
          <div className="absolute top-10 right-10 w-32 h-32 border-2 border-white/20 rounded-full rotate-12"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 border-2 border-white/10 rounded-full -rotate-12"></div>
        </div>

        {/* Left Side - Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col items-center justify-center relative">
          {/* Back to Home Button */}
          <button 
            onClick={onBackToHome}
            className="absolute top-8 left-8 text-xs font-bold text-brand-navy/40 hover:text-brand-lime transition-colors uppercase tracking-widest"
          >
            Back to Home
          </button>

          <div className="w-full max-sm flex flex-col gap-8">
            {/* Logo */}
            <div className="flex flex-col items-center gap-2 mb-4">
              <LogoIcon className="w-16 h-16" />
              <div className="flex flex-col items-center leading-none">
                <h2 className="text-3xl font-black text-brand-navy tracking-tight">
                  Digital<span className="text-brand-navy/80">Minds</span>
                </h2>
                <span className="text-xl font-black text-brand-navy tracking-[0.2em] uppercase">Academy</span>
              </div>
            </div>

            {/* Form */}
            <motion.form 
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
              className="flex flex-col gap-6" 
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Email Field */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="flex flex-col gap-1"
              >
                <label className="text-xs font-bold text-brand-navy/60 uppercase tracking-wider">Email</label>
                <div className="relative flex items-center border-b-2 border-brand-lime pb-2">
                  <Mail size={18} className="text-brand-navy mr-3" />
                  <input 
                    type="email" 
                    placeholder="anon.dmibpo" 
                    className="w-full bg-transparent text-brand-navy font-medium placeholder:text-brand-navy/30 focus:outline-none"
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="flex flex-col gap-1"
              >
                <label className="text-xs font-bold text-brand-navy/60 uppercase tracking-wider">Password</label>
                <div className="relative flex items-center border-b-2 border-brand-lime pb-2">
                  <Lock size={18} className="text-brand-navy mr-3" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="********" 
                    className="w-full bg-transparent text-brand-navy font-medium placeholder:text-brand-navy/30 focus:outline-none"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-brand-navy/40 hover:text-brand-navy transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                
                <div className="flex items-center justify-between mt-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-brand-lime focus:ring-brand-lime" />
                    <span className="text-[10px] font-bold text-brand-navy/60 group-hover:text-brand-navy transition-colors">Remember me?</span>
                  </label>
                  <button className="text-[10px] font-bold text-brand-navy/60 hover:text-brand-lime transition-colors">
                    Forgot your password?
                  </button>
                </div>
              </motion.div>

              {/* Login Button */}
              <motion.button 
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1 }
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-lime text-brand-navy font-black py-4 rounded-xl shadow-lg hover:brightness-105 transition-all mt-2"
              >
                Login
              </motion.button>

              <motion.p 
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 }
                }}
                className="text-xs font-bold text-brand-navy/60 text-center"
              >
                New here? <button onClick={onSignUp} className="text-brand-lime hover:underline">Sign up</button>
              </motion.p>

              {/* Divider */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 }
                }}
                className="relative flex items-center py-2"
              >
                <div className="flex-grow border-t border-gray-100"></div>
              </motion.div>

              {/* Google Sign In */}
              <motion.button 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gray-200 text-brand-navy font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-300 transition-all"
              >
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
                Sign in with Google
              </motion.button>
            </motion.form>

            {/* Footer Links */}
            <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-brand-navy/40 uppercase tracking-widest mt-4">
              <a href="#" className="hover:text-brand-lime transition-colors">About Us</a>
              <span>•</span>
              <a href="#" className="hover:text-brand-lime transition-colors">Contact Us</a>
              <span>•</span>
              <a href="#" className="hover:text-brand-lime transition-colors">Terms of Use</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { SignUp } from './components/SignUp';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { UserDashboard } from './components/UserDashboard';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'signup' | 'login' | 'admin' | 'user'>('home');

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-lime/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Header 
              onSignUp={() => setCurrentPage('signup')} 
              onLogin={() => setCurrentPage('login')}
            />
            <main>
              <Hero onSignUp={() => setCurrentPage('signup')} />
              
              {/* Admin/User Shortcuts for Demo Purposes */}
              <div className="fixed bottom-4 right-4 z-50 flex gap-2">
                <button 
                  onClick={() => setCurrentPage('admin')}
                  className="bg-brand-navy text-white text-[10px] px-3 py-1 rounded-full opacity-20 hover:opacity-100 transition-opacity"
                >
                  Admin View
                </button>
                <button 
                  onClick={() => setCurrentPage('user')}
                  className="bg-brand-navy text-white text-[10px] px-3 py-1 rounded-full opacity-20 hover:opacity-100 transition-opacity"
                >
                  User View
                </button>
              </div>
            </main>
            <Footer />
          </motion.div>
        )}

        {currentPage === 'signup' && (
          <motion.div
            key="signup"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SignUp 
              onBackToHome={() => setCurrentPage('home')} 
              onLogin={() => setCurrentPage('login')} 
            />
          </motion.div>
        )}

        {currentPage === 'login' && (
          <motion.div
            key="login"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Login 
              onBackToHome={() => setCurrentPage('home')} 
              onSignUp={() => setCurrentPage('signup')} 
            />
          </motion.div>
        )}

        {currentPage === 'admin' && (
          <motion.div
            key="admin"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminDashboard 
              onLogout={() => setCurrentPage('home')} 
            />
          </motion.div>
        )}

        {currentPage === 'user' && (
          <motion.div
            key="user"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <UserDashboard 
              onLogout={() => setCurrentPage('home')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}






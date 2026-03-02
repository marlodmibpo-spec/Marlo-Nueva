import React from 'react';
import { ArrowRight, Facebook, Linkedin, Youtube, Twitter, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white border-t border-brand-lime/30 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand & Newsletter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <Logo />
          <p className="text-sm text-gray-500 font-medium">
            Stay in the know by subscribing to our courses below.
          </p>
          <div className="relative flex items-center">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-lime transition-colors"
            />
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-2 bg-gray-200 p-1.5 rounded-md hover:bg-brand-lime hover:text-white transition-all"
            >
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>
        
        {/* Quick Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <h3 className="font-bold text-brand-navy uppercase tracking-wider text-sm">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-600 font-medium">
            <li><motion.a whileHover={{ x: 5 }} href="#" className="inline-block hover:text-brand-lime transition-colors">Home</motion.a></li>
            <li><motion.a whileHover={{ x: 5 }} href="#" className="inline-block hover:text-brand-lime transition-colors">About Us</motion.a></li>
            <li><motion.a whileHover={{ x: 5 }} href="#" className="inline-block hover:text-brand-lime transition-colors">Courses</motion.a></li>
            <li><motion.a whileHover={{ x: 5 }} href="#" className="inline-block hover:text-brand-lime transition-colors">Contact</motion.a></li>
          </ul>
        </motion.div>
        
        {/* Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <h3 className="font-bold text-brand-navy uppercase tracking-wider text-sm">Contact</h3>
          <div className="flex flex-col gap-4 text-xs text-gray-600 font-medium leading-relaxed">
            <div>
              <p className="font-bold text-brand-navy uppercase mb-1">Digital Minds BPO Services Inc.</p>
              <p>3F Greenwood Magsaysay Building, Magsaysay Avenue,</p>
              <p>Naga City, Philippines</p>
            </div>
            <div>
              <p>2F Robledo Building, J Miranda Avenue,</p>
              <p>Naga City, Philippines</p>
            </div>
          </div>
        </motion.div>
        
        {/* Social */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-4"
        >
          <h3 className="font-bold text-brand-navy uppercase tracking-wider text-sm">Social</h3>
          <div className="flex items-center gap-3">
            {[
              { icon: <Facebook size={16} />, href: "#" },
              { icon: <Linkedin size={16} />, href: "#" },
              { icon: <Twitter size={16} />, href: "#" },
              { icon: <Youtube size={16} />, href: "#" },
              { icon: <Instagram size={16} />, href: "#" },
            ].map((social, i) => (
              <motion.a 
                key={i}
                whileHover={{ y: -5, backgroundColor: "#c1d72e" }}
                href={social.href} 
                className="bg-brand-navy text-white p-2 rounded-full transition-all"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-center items-center gap-4"
      >
        <p className="text-[10px] text-gray-400 font-medium">
          Copyright © 2024 - Digital Minds BPO Services Inc. All Rights Reserved
        </p>
      </motion.div>
    </footer>
  );
};

import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import FrostRealmLogo from './FrostRealmLogo';

const Footer = () => {
  return (
    <footer className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="p-8 border border-[#D95A2B]/60 rounded-3xl text-center space-y-6"
        >
            <p className="text-lg md:text-xl text-gray-300">
                Bringing joy, lights, and magical moments to your winter season.
            </p>
            <div className="flex justify-center">
                <FrostRealmLogo />
            </div>
            <div className="pt-4 border-t border-gray-700/50 text-sm text-gray-400">
                &copy; {new Date().getFullYear()} Winter Wonderland Event. All Rights Reserved
            </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
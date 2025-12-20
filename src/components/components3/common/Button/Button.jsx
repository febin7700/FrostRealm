// src/components/common/Button/Button.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

/**
 * Reusable motion button component for Framer Motion effects.
 */
const Button = ({ children, onClick, className = '', type = 'button' }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`app-button ${className}`}
      whileHover={{ scale: 1.05, boxShadow: "0px 0px 10px rgba(0, 123, 255, 0.5)" }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
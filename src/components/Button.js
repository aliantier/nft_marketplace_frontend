import React from 'react';
import { motion } from 'framer-motion';
import '../index.css';

const Button = ({ children, variant = 'primary', onClick, className = '', style = {}, ...props }) => {
  const baseStyle = {
    padding: '10px 24px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    outline: 'none',
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, var(--primary) 0%, #6b46c1 100%)',
      color: 'white',
      boxShadow: '0 4px 14px 0 rgba(127, 90, 240, 0.39)',
    },
    secondary: {
      background: 'transparent',
      border: '1px solid var(--primary)',
      color: 'var(--primary)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)',
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ ...baseStyle, ...variants[variant], ...style }}
      className={className}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;

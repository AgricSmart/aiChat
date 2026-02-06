import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// Page transition variants
const pageVariants = {
  initial: (direction) => ({ 
    opacity: 0, 
    x: direction === 'next' ? '100%' : '-100%'
  }),
  in: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeInOut'
    }
  },
  out: (direction) => ({ 
    opacity: 0, 
    x: direction === 'next' ? '-100%' : '100%',
    transition: {
      duration: 0.5,
      ease: 'easeInOut'
    }
  })
};

// Mapping of routes to determine navigation direction
const routeOrder = [
  '/', 
  '/mission', 
  '/methods', 
  '/products', 
  '/ai'
];

const PageTransition = ({ children }) => {
  const location = useLocation();
  
  // Determine navigation direction
  const currentIndex = routeOrder.indexOf(location.pathname);
  const prevIndex = routeOrder.indexOf(location.state?.prevPath || '');
  const direction = currentIndex > prevIndex ? 'next' : 'prev';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        custom={direction}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%',
          top: 0,
          left: 0
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
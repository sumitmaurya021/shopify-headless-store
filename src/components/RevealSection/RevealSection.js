import React from 'react';
import { motion } from 'framer-motion';

function RevealSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.9, 
        ease: [0.16, 1, 0.3, 1] // Premium smooth easing curve
      }}
      className="reveal-section"
    >
      {children}
    </motion.div>
  );
}

export default RevealSection;

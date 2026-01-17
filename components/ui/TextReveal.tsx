import React, { useRef } from 'react';
import { motion, useInView, Variant } from 'framer-motion';

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  block?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({ 
  children, 
  className = '', 
  delay = 0,
  threshold = 0.5,
  block = false
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Record<string, Variant> = {
    hidden: { 
      y: '100%',
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.33, 1, 0.68, 1], // Cubic bezier for "heavy" feel
      },
    },
  };

  // If simple text string, wrap in span for mask effect
  if (typeof children === 'string') {
    return (
      <div ref={ref} className={`overflow-hidden ${block ? 'block' : 'inline-block'} ${className}`}>
        <motion.span
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={itemVariants}
          className={`inline-block ${block ? 'w-full' : ''}`}
        >
          {children}
        </motion.span>
      </div>
    );
  }

  // Complex children not fully supported by this simple mask, return as is wrapped
  return <div className={className}>{children}</div>;
};

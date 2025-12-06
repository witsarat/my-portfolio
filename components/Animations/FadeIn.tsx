'use client'; // ต้องมี เพราะ animation ทำงานฝั่ง client

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;       // หน่วงเวลา (เช่น ให้มันมาช้าหน่อย)
  direction?: 'up' | 'down' | 'left' | 'right'; // ทิศทางที่จะให้ลอยมา
  fullWidth?: boolean;
  className?: string;
}

const FadeIn = ({ 
  children, 
  delay = 0, 
  direction = 'up', 
  fullWidth = false,
  className = ''
}: FadeInProps) => {
  
  // กำหนดทิศทางการขยับ
  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directionOffset[direction] 
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0 
      }}
      viewport={{ once: true, margin: "-50px" }} // เล่นแค่รอบเดียวตอนเลื่อนมาถึง
      transition={{ 
        duration: 0.7, 
        delay: delay, 
        ease: "easeOut" 
      }}
      className={`${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
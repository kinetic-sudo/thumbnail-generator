'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
  exit: {
    y: -50,
    opacity: 0,
    transition: { duration: 0.5, ease: "easeInOut" }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } 
  }
};

export const LogoLoader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      <div className="relative flex flex-col items-center gap-6">
        
        {/* 1. Animated Icon */}
        <motion.div variants={itemVariants} className="relative">
            <div className="size-16 bg-[#ff2e00] rounded-2xl flex items-center justify-center shadow-2xl shadow-[#ff2e00]/30">
                <Zap className="text-white fill-white" size={32} />
            </div>
            {/* Ping effect behind icon */}
            <motion.div 
                className="absolute inset-0 bg-[#ff2e00] rounded-2xl -z-10"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
        </motion.div>

        {/* 2. Typography Reveal */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-1">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900 uppercase">
                VISIONS
            </h1>
            <p className="text-[10px] font-bold tracking-[0.4em] text-slate-400 uppercase">
                Studio Intelligence
            </p>
        </motion.div>

        {/* 3. Precision Progress Bar */}
        <motion.div 
            variants={itemVariants} 
            className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden mt-4 relative"
        >
            <motion.div 
                className="absolute top-0 left-0 h-full bg-[#ff2e00]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ 
                    duration: 2.2, 
                    ease: "easeInOut",
                    delay: 0.2 
                }}
            />
        </motion.div>

        {/* 4. Loading Status Text */}
        <motion.div variants={itemVariants} className="absolute -bottom-16">
            
        </motion.div>

      </div>
    </motion.div>
  );
};

export default LogoLoader;
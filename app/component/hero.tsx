'use client'
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- CONFIGURATION ---
const PHRASES = [
  "VISIONS TO VIEWS",
  "IDEAS TO IMPACT", 
  "CONCEPTS TO CLICKS",
  "CONTENT TO CASH"
];

const TYPING_SPEED = 100;   // ms per char
const DELETING_SPEED = 50;  // ms per char (faster backspace)
const PAUSE_TIME = 2000;    // Time to wait before deleting

// --- ANIMATION VARIANTS ---
const blinkingCursor = {
  initial: { opacity: 0 },
  animate: {
    opacity: [0, 1, 0],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// --- HERO SECTION COMPONENT ---
const HeroSection = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(TYPING_SPEED);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % PHRASES.length;
      const fullText = PHRASES[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      // Typing Speed logic
      setTypingSpeed(isDeleting ? DELETING_SPEED : TYPING_SPEED);

      if (!isDeleting && text === fullText) {
        // Finished typing, wait before deleting
        setTimeout(() => setIsDeleting(true), PAUSE_TIME);
      } else if (isDeleting && text === '') {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // Helper to color the last word red
  const renderText = () => {
    const words = text.split(" ");
    return words.map((word, index) => {
        // If it's the last word (and we have more than one word), make it red
        const isLast = index === words.length - 1 && words.length > 1;
        return (
            <span key={index} className={isLast ? "text-[#ff2e00] glow-text" : "text-slate-900"}>
                {word}{index < words.length - 1 ? " " : ""}
            </span>
        );
    });
  };

  return (
    <div className="relative mx-auto mt-20 mb-10 flex max-w-7xl flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      
      {/* Grid Lines & Beams */}
      <div className="absolute inset-y-0 left-0 -z-10 h-full w-px bg-neutral-200/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-[#ff2e00] to-transparent" />
      </div>
      <div className="absolute inset-y-0 right-0 -z-10 h-full w-px bg-neutral-200/80">
        <div className="absolute h-40 w-px bg-gradient-to-b from-transparent via-[#ff2e00] to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px w-full bg-neutral-200/80">
        <div className="absolute mx-auto h-px w-40 bg-gradient-to-r from-transparent via-[#ff2e00] to-transparent" />
      </div>

      <div className="px-4 py-10 md:py-20 w-full flex flex-col items-center">
        {/* Live Badge */}
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#ff2e00]/5 border border-[#ff2e00]/20 rounded-full mb-8"
        >
            <span className="w-2 h-2 rounded-full bg-[#ff2e00] animate-pulse"></span>
            <span className="text-[#ff2e00] text-[10px] font-bold uppercase tracking-[0.2em]">Live: V2.0 Now Available</span>
        </motion.div>

        {/* Dynamic Typewriter Headline */}
        <div className="relative z-10 mx-auto max-w-5xl text-center h-[120px] md:h-[160px] flex items-center justify-center">
            <h1 className="text-5xl font-black tracking-tighter md:text-7xl lg:text-9xl uppercase leading-[0.9]">
              {renderText()}
              {/* Blinking Cursor */}
              <motion.span 
                variants={blinkingCursor} 
                initial="initial" 
                animate="animate"
                className="inline-block h-[0.8em] w-2 bg-[#ff2e00] align-middle ml-1"
              />
            </h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }} 
          className="relative z-10 mx-auto max-w-xl py-6 text-center text-lg font-normal text-slate-500 leading-relaxed"
        >
          AI-powered thumbnails designed to skyrocket your CTR. <br className="hidden md:block"/>
          High-contrast, viral-ready designs in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-4"
        >
          <button 
            onClick={onOpenModal}
            className="w-60 transform rounded-lg bg-[#ff2e00] px-6 py-4 font-bold uppercase tracking-widest text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d42600] shadow-xl shadow-[#ff2e00]/20"
          >
            Start Creating
          </button>
          <button className="w-60 transform rounded-lg border border-gray-200 bg-white px-6 py-4 font-bold uppercase tracking-widest text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50 hover:border-[#ff2e00]/30">
            View Showcase
          </button>
        </motion.div>

        {/* 3D Tilted Image Container */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 1, type: "spring" }}
          style={{ perspective: "1000px" }}
          className="relative z-10 mt-20 w-full max-w-5xl rounded-3xl border border-neutral-200 bg-neutral-100/50 p-4 shadow-2xl backdrop-blur-sm"
        >
          <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white relative aspect-[16/9] group cursor-pointer" onClick={onOpenModal}>
            <div className="absolute inset-0 bg-gradient-to-t from-[#ff2e00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            
            {/* The Unsplash Image */}
            <img
              src="https://plus.unsplash.com/premium_photo-1683287925874-f8b46c6437ae?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="YouTube Dashboard Analytics"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                <span className="bg-white/90 backdrop-blur text-[#ff2e00] font-bold px-6 py-3 rounded-full shadow-lg text-sm uppercase tracking-widest border border-[#ff2e00]/10">
                    Click to Generate
                </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSection;
'use client';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Upload, Cpu, Download } from 'lucide-react';

const WorkflowTimeline = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Add physics to the scroll for that "premium" weighted feel
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  // The beam grows from 0% to 100% height
  const height = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

  const steps = [
    {
      title: "Upload Context",
      desc: "Securely drop your raw images or frame exports into our encrypted studio portal. We analyze visual data points instantly.",
      icon: Upload
    },
    {
      title: "Neural Generation",
      desc: "Our proprietary models analyze your niche and generate 10+ high-impact composition options in seconds.",
      icon: Cpu
    },
    {
      title: "High-Res Export",
      desc: "Select your winner. Export 4K ready assets directly to your workflow with optimized metadata included.",
      icon: Download
    }
  ];

  return (
    <section className="w-full bg-white py-32 px-6 relative overflow-hidden" ref={containerRef}>
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-24 text-center relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#ff2e00] text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
        >
          The Process
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900"
        >
          How it works
        </motion.h2>
      </div>

      <div className="relative max-w-5xl mx-auto">
        
        {/* --- CENTRAL SPINE (The Timeline Track) --- */}
        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-100 -translate-x-1/2 z-0">
            {/* The Active Red Beam */}
            <motion.div 
                style={{ height }}
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#ff2e00] via-[#ff2e00] to-[#ff2e00] shadow-[0_0_20px_2px_rgba(255,46,0,0.4)] rounded-full"
            />
        </div>

        {/* --- TIMELINE CARDS --- */}
        <div className="space-y-20 relative z-10 pb-12">
          {steps.map((step, i) => (
            <TimelineItem key={i} step={step} index={i} />
          ))}
        </div>

        {/* --- CTA BUTTON AT END OF PATH --- */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center pt-12 relative z-20"
        >
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#ff2e00] to-orange-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <button onClick={onOpenModal} className="relative px-10 py-4 bg-slate-900 text-white rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform shadow-2xl">
                Start Your Project
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// --- INDIVIDUAL CARD COMPONENT ---
const TimelineItem = ({ step, index }: { step: any, index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div 
            // Trigger animation when the card hits the center of the viewport
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 ${isEven ? 'md:flex-row-reverse' : ''}`}
        >
            {/* 1. THE CARD */}
            <div className={`flex-1 w-full ${isEven ? 'md:pl-24' : 'md:pr-24 text-left md:text-right'}`}>
                <motion.div 
                    whileHover={{ y: -5 }}
                    // Highlight Logic: When in view, add border color
                    whileInView={{ borderColor: "rgba(255, 46, 0, 0.3)", boxShadow: "0 20px 40px -10px rgba(255,46,0,0.1)" }}
                    viewport={{ margin: "-20%" }}
                    className="group relative bg-white p-8 md:p-10 rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] transition-all duration-500"
                >
                    <div className={`flex items-center gap-4 mb-4 ${isEven ? '' : 'md:flex-row-reverse'}`}>
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-[#ff2e00] group-hover:bg-[#ff2e00]/5 transition-colors duration-300">
                            <step.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#ff2e00] transition-colors duration-300">
                            {step.title}
                        </h3>
                    </div>
                    <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                        {step.desc}
                    </p>
                </motion.div>
            </div>

            {/* 2. THE CENTER NODE & CONNECTOR */}
            <div className="relative flex flex-col items-center justify-center w-[56px] md:w-auto flex-shrink-0 px-2">
                
                {/* Center Circle */}
                <motion.div 
                    whileInView={{ scale: 1.2, backgroundColor: "#ffffff", borderColor: "#ff2e00" }}
                    viewport={{ margin: "-50% 0px -50% 0px" }} // Activates exactly when crossing center
                    transition={{ duration: 0.3 }}
                    className="size-4 rounded-full bg-slate-200 border-[3px] border-white z-20 shadow-sm relative"
                />

                {/* Desktop Curved Connector SVG */}
                <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 z-0 ${isEven ? 'right-[50%] mr-2' : 'left-[50%] ml-2'}`}>
                    <svg width="100" height="20" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg" 
                         className={`opacity-40 ${!isEven && "transform scale-x-[-1]"}`}>
                        <path 
                            d="M100 10H0" 
                            stroke="#cbd5e1" 
                            strokeWidth="1" 
                            strokeDasharray="4 4"
                        />
                        {/* Animated Overlay for Connector */}
                        <motion.path 
                            d="M100 10H0" 
                            stroke="#ff2e00" 
                            strokeWidth="2" 
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ margin: "-50% 0px -50% 0px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                    </svg>
                </div>
            </div>

            {/* 3. SPACER */}
            <div className="flex-1 hidden md:block" />
        </motion.div>
    );
};

export default WorkflowTimeline;
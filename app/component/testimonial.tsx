import { useState, useEffect } from "react";
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA ---
const TESTIMONIALS = [
    {
      id: 1,
      company: "Kaggle",
      quote: "The AI generation capabilities have completely transformed our content workflow. What used to take hours now takes minutes. The attention mapping feature is a game changer.",
      author: "Daniel Henderson",
      role: "Engineering Manager, Kaggle"
    },
    {
      id: 2,
      company: "Linear",
      quote: "Visions is the missing link in our creative stack. The high-contrast V3 model produces designs that consistently outperform our manual creations by over 40%.",
      author: "Sarah Jenkins",
      role: "Product Lead, Linear"
    },
    {
      id: 3,
      company: "Vercel",
      quote: "Simply incredible. The viral DNA scan predicted our most successful video of the year before we even posted it. Essential tool for any serious creator.",
      author: "James Miller",
      role: "VP of Marketing, Vercel"
    }
  ];

// --- COMPONENT: TESTIMONIAL SECTION ---
const TestimonialSection = () => {
    const [activeTab, setActiveTab] = useState(0);
    const duration = 5000; // 5 seconds per slide
  
    useEffect(() => {
      const timer = setInterval(() => {
        setActiveTab((prev) => (prev + 1) % TESTIMONIALS.length);
      }, duration);
      return () => clearInterval(timer);
    }, []);
  
    return (
      <section className="w-full bg-white py-24 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: Content & Progress Bars */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                What our customers think
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed max-w-md">
                Join thousands of creators who use Visions to dominate the algorithm. 
                See why leading tech companies trust our AI.
              </p>
            </div>
  
            {/* Progress Bars */}
            <div className="flex gap-4 mt-8">
              {TESTIMONIALS.map((_, index) => (
                <div 
                  key={index} 
                  className="h-1.5 flex-1 bg-slate-200 rounded-full overflow-hidden cursor-pointer"
                  onClick={() => setActiveTab(index)}
                >
                  <motion.div
                    className="h-full bg-slate-900"
                    initial={{ width: "0%" }}
                    animate={{ 
                      width: activeTab === index ? "100%" : activeTab > index ? "100%" : "0%" 
                    }}
                    transition={{ 
                      duration: activeTab === index ? duration / 1000 : 0.3, 
                      ease: "linear" 
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
  
          {/* RIGHT: Animated Card */}
          <div className="relative h-[400px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 rounded-xl p-12 h-full flex flex-col justify-between">
                  
                  {/* Logo Placeholder */}
                  <div className="text-2xl font-bold text-slate-900 tracking-tight">
                    {TESTIMONIALS[activeTab].company}
                  </div>
  
                  {/* Quote */}
                  <blockquote className="text-xl text-slate-600 font-normal italic leading-relaxed">
                    "{TESTIMONIALS[activeTab].quote}"
                  </blockquote>
  
                  {/* Author Info */}
                  <div>
                    <div className="font-bold text-slate-900 text-lg">
                      {TESTIMONIALS[activeTab].author}
                    </div>
                    <div className="text-slate-500 text-sm mt-1">
                      {TESTIMONIALS[activeTab].role}
                    </div>
                  </div>
  
                  {/* Decorative Side Strip */}
                  <div className="absolute right-0 top-0 bottom-0 w-2 bg-slate-900 rounded-r-xl" />
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Background Card Effect (The "Second Card" visual stack) */}
            <div className="absolute inset-0 bg-slate-50 border border-slate-100 rounded-xl transform translate-x-4 translate-y-4 -z-10" />
          </div>
  
        </div>
      </section>
    );
  };
  
  export default TestimonialSection
'use client'
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoLoader from './component/loader';
import { 
  Zap, 
  Menu, 
  Plus, 
  CheckCircle, 
  Sparkles, 
  Download, 
  Globe, 
  X,
  ScanEye,
  TrendingUp,
  ShieldCheck,
  MousePointer2
} from 'lucide-react';
import TestimonialSection from './component/testimonial'
import WorkflowTimeline from './component/timeline';
import HeroSection from './component/hero';

// --- HERO SECTION COMPONENT (Integrated with Framer Motion) ---


const ThumbnailGenerator = () => {
  // --- STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [generatedThumbnail, setGeneratedThumbnail] = useState<string | null>(null);
  const [queuePosition, setQueuePosition] = useState<number | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [isLoading, setIsLoading] = useState(true);
  
  // --- API HANDLER ---
  const handleGenerateThumbnail = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setQueuePosition(Math.floor(Math.random() * 5) + 1);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY || "",
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-3-sonnet-20240229",
          max_tokens: 1000,
          messages: [
            { 
              role: "user", 
              content: `You are a professional YouTube thumbnail designer. Based on this prompt: "${prompt}", provide a detailed description of an eye-catching YouTube thumbnail design that would get high CTR. Include: main subject, colors, text placement, visual elements, and composition. Keep it concise but specific. Format as: SUBJECT: [description], COLORS: [palette], TEXT: [placement and style], ELEMENTS: [key visual elements], COMPOSITION: [layout]`
            }
          ],
        })
      });

      const data = await response.json();
      
      if (data.content && data.content[0]) {
        const thumbnailDescription = data.content[0].text;
        
        setTimeout(() => {
          setGeneratedThumbnail(thumbnailDescription);
          setIsGenerating(false);
          setQueuePosition(null);
        }, 2000);
      } else {
        throw new Error("Invalid API response");
      }
      
    } catch (error) {
      console.error("Error generating thumbnail:", error);
      setIsGenerating(false);
      setQueuePosition(null);
    }
  };

  useEffect(() => {
    // Simulate loading time (e.g., 3 seconds)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#ff2e00] selection:text-white overflow-x-hidden">
      {/* 1. WRAP LOADER IN ANIMATEPRESENCE */}
      <AnimatePresence mode="wait">
        {isLoading && <LogoLoader key="loader" />}
      </AnimatePresence>

      {/* 2. MAIN WEBSITE CONTENT */}
      {!isLoading && (
        <>
          {/* CSS for Grid, Marquee, and Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&display=swap');
        
        body { font-family: 'Space Grotesk', sans-serif; }
        
        .framer-grid {
          background-image: linear-gradient(to right, #00000008 1px, transparent 1px),
                            linear-gradient(to bottom, #00000008 1px, transparent 1px);
          background-size: 40px 40px;
        }
        
        .glow-text {
            text-shadow: 0 0 30px rgba(255, 46, 0, 0.2);
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>

      {/* Navbar */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
        <div className="w-full max-w-xl bg-white/80 backdrop-blur-xl border border-black/5 rounded-full px-6 py-3 flex items-center justify-between shadow-xl shadow-black/5">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-[#ff2e00] rounded flex items-center justify-center shadow-lg shadow-[#ff2e00]/20">
              <Zap className="text-white fill-white" size={16} />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">VISIONS</span>
          </div>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
             <Menu size={20} className="text-slate-600" />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 pb-20 framer-grid min-h-screen flex flex-col items-center">
        
        {/* --- INTEGRATED HERO SECTION --- */}
        <HeroSection onOpenModal={() => setIsModalOpen(true)} />

        {/* --- SOCIAL PROOF --- */}
        <section className="mt-10 w-full border-t border-black/5 bg-slate-50/50 backdrop-blur-sm py-10">
          <div className="max-w-6xl mx-auto px-6">
              <p className="text-[10px] font-bold text-center text-[#ff2e00] tracking-[0.3em] mb-8 uppercase opacity-80">Trusted by Creators</p>
              <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 hover:opacity-100 transition-all duration-500 grayscale hover:grayscale-0">
                 {[
                    { subs: "4.2M", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
                    { subs: "1.8M", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack" },
                    { subs: "850K", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                    { subs: "2.1M", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Max" }
                 ].map((creator, i) => (
                    <div key={i} className="flex flex-col items-center gap-3">
                      <div className="size-12 rounded-full border border-black/10 bg-white overflow-hidden shadow-sm">
                         <img src={creator.img} alt="Creator" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500">{creator.subs} Subs</span>
                    </div>
                 ))}
              </div>
          </div>
        </section>

        {/* --- SERVICES & WORKFLOW --- */}
        <section className="w-full max-w-7xl mx-auto py-24 px-6">
            
            {/* Visual Hero for this section */}
            <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-black/5 mb-12 shadow-xl shadow-black/5 group">
                <img 
                    alt="Hero Vision" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    src="https://plus.unsplash.com/premium_photo-1682124651258-410b25fa9dc0?q=80&w=3421&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 md:p-12">
                    <span className="text-[#ff2e00] font-bold text-xs tracking-widest uppercase mb-2">Next Gen Visuals</span>
                    <h1 className="text-white text-3xl md:text-5xl font-bold leading-none tracking-tighter uppercase">Thumbnail<br/>Intelligence</h1>
                </div>
            </div>

            {/* Studio Intelligence Grid */}
            <div className="pt-8 pb-4">
                <p className="text-[#ff2e00] text-[10px] font-bold tracking-[0.3em] uppercase mb-1">Features</p>
                <h2 className="text-slate-900 text-[28px] font-bold leading-[1.1] tracking-[-0.03em] uppercase">Studio Intelligence</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border-y border-black/10 mt-4 overflow-hidden rounded-lg">
                <div className="flex flex-col gap-4 bg-white p-6 hover:bg-slate-50 transition-colors h-full">
                    <ScanEye className="text-[#ff2e00]" size={32} />
                    <div className="flex flex-col gap-1">
                        <h2 className="text-slate-900 text-sm font-bold leading-tight uppercase">AI Analysis</h2>
                        <p className="text-slate-500 text-xs font-normal leading-relaxed">Deep visual scanning for engagement metrics.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-4 bg-white p-6 hover:bg-slate-50 transition-colors h-full">
                    <TrendingUp className="text-[#ff2e00]" size={32} />
                    <div className="flex flex-col gap-1">
                        <h2 className="text-slate-900 text-sm font-bold leading-tight uppercase">Optimization</h2>
                        <p className="text-slate-500 text-xs font-normal leading-relaxed">Maximize CTR with predictive heatmaps.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-4 bg-white p-6 hover:bg-slate-50 transition-colors h-full">
                    <Zap className="text-[#ff2e00]" size={32} />
                    <div className="flex flex-col gap-1">
                        <h2 className="text-slate-900 text-sm font-bold leading-tight uppercase">Iteration</h2>
                        <p className="text-slate-500 text-xs font-normal leading-relaxed">Generate 10+ variants in under 60 seconds.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-4 bg-white p-6 hover:bg-slate-50 transition-colors h-full">
                    <ShieldCheck className="text-[#ff2e00]" size={32} />
                    <div className="flex flex-col gap-1">
                        <h2 className="text-slate-900 text-sm font-bold leading-tight uppercase">Alignment</h2>
                        <p className="text-slate-500 text-xs font-normal leading-relaxed">Keep your brand identity perfectly consistent.</p>
                    </div>
                </div>
            </div>

            {/* The Workflow */}
            <WorkflowTimeline onOpenModal={() => setIsModalOpen(true)}/>



            {/* Section CTA */}
            <div className="mt-8 mb-12">
                <div className="bg-slate-900 rounded-2xl p-12 flex flex-col items-center text-center gap-6 shadow-2xl shadow-slate-900/20 max-w-4xl mx-auto">
                    <h2 className="text-white text-3xl font-bold uppercase tracking-tight">Ready to dominate the algorithm?</h2>
                    <button onClick={() => setIsModalOpen(true)} className="w-full max-w-xs bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform">
                        Start Your Project
                    </button>
                </div>
            </div>
        </section>


        <TestimonialSection />

        {/* --- PRICING SECTION --- */}
        <section className="px-6 py-24 w-full border-t border-black/5 bg-slate-50/50">
             
             {/* Header */}
             <div className="px-6 text-center max-w-3xl mx-auto">
                <h1 className="text-slate-900 tracking-tight text-5xl font-bold leading-[1.1] pb-4">Simple, Transparent Pricing</h1>
                <p className="text-slate-500 text-lg font-normal leading-relaxed">AI-enhanced thumbnails that convert more viewers into subscribers.</p>
            </div>

            {/* Toggle Switch */}
            <div className="flex justify-center px-6 py-8">
                <div className="flex h-12 w-full max-w-[320px] items-center justify-center rounded-xl bg-slate-200 p-1">
                    <button 
                        onClick={() => setBillingCycle('monthly')}
                        className={`flex h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-semibold transition-all ${billingCycle === 'monthly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Monthly
                    </button>
                    <button 
                         onClick={() => setBillingCycle('yearly')}
                         className={`flex h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-semibold transition-all ${billingCycle === 'yearly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Yearly
                        <span className="ml-1 text-[10px] bg-[#ff2e00]/10 text-[#ff2e00] px-1.5 py-0.5 rounded-full">-20%</span>
                    </button>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                
                {/* Basic Plan */}
                <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:shadow-xl hover:shadow-slate-200/50">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-slate-400 text-sm font-bold tracking-widest uppercase">Basic</h2>
                        <div className="flex items-baseline gap-1 text-slate-900">
                            <span className="text-5xl font-bold tracking-tight">${billingCycle === 'monthly' ? '29' : '24'}</span>
                            <span className="text-slate-400 font-medium">/mo</span>
                        </div>
                        <p className="text-slate-500 text-sm mt-2">Perfect for hobbyists and starting creators.</p>
                    </div>
                    <button className="w-full py-4 rounded-xl bg-slate-900 text-white text-base font-bold transition-transform active:scale-95 mt-auto">
                        Get Started
                    </button>
                    <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
                        {['10 AI Thumbnails / mo', 'Standard Resolution', 'Email Support'].map((feat, i) => (
                            <div key={i} className="text-sm font-medium flex gap-3 text-slate-700">
                                <CheckCircle className="text-[#ff2e00]" size={20} />
                                {feat}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pro Plan */}
                <div className="relative flex flex-col gap-6 rounded-2xl border-2 border-[#ff2e00] bg-white p-8 shadow-2xl shadow-[#ff2e00]/10 transition-all md:-translate-y-4 z-10">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="bg-[#ff2e00] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-[#ff2e00]/40">Most Popular</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-[#ff2e00] text-sm font-bold tracking-widest uppercase">Pro</h2>
                        <div className="flex items-baseline gap-1 text-slate-900">
                            <span className="text-5xl font-bold tracking-tight">${billingCycle === 'monthly' ? '79' : '65'}</span>
                            <span className="text-slate-400 font-medium">/mo</span>
                        </div>
                        <p className="text-slate-500 text-sm mt-2">Scale your channel with unlimited AI generation.</p>
                    </div>
                    <button className="w-full py-4 rounded-xl bg-[#ff2e00] text-white text-base font-bold shadow-lg shadow-[#ff2e00]/30 transition-transform active:scale-95 mt-auto">
                        Start Free Trial
                    </button>
                    <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
                        {['Unlimited AI Thumbnails', '4K Ultra Resolution', 'Priority Rendering Queue', 'Custom Brand Kits', 'A/B Test Thumbnails'].map((feat, i) => (
                            <div key={i} className="text-sm font-medium flex gap-3 text-slate-700">
                                <CheckCircle className="text-[#ff2e00]" size={20} />
                                {feat}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Enterprise Plan */}
                <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:shadow-xl hover:shadow-slate-200/50">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-slate-400 text-sm font-bold tracking-widest uppercase">Enterprise</h2>
                        <div className="flex items-baseline gap-1 text-slate-900">
                            <span className="text-4xl font-bold tracking-tight">Custom</span>
                        </div>
                        <p className="text-slate-500 text-sm mt-2">For studios and media agencies managing multiple brands.</p>
                    </div>
                    <button className="w-full py-4 rounded-xl border-2 border-slate-200 bg-transparent text-slate-900 text-base font-bold transition-transform active:scale-95 hover:border-slate-900 mt-auto">
                        Contact Sales
                    </button>
                    <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
                        {['Dedicated Account Manager', 'Fine-tuned AI Models', 'API access & Webhooks'].map((feat, i) => (
                            <div key={i} className="text-sm font-medium flex gap-3 text-slate-700">
                                <CheckCircle className="text-[#ff2e00]" size={20} />
                                {feat}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="px-6 py-12 text-center">
                <p className="text-slate-500 text-sm">Have more questions? <a className="text-[#ff2e00] font-bold underline underline-offset-4" href="#">Talk to an expert</a></p>
            </div>
        </section>

      </main>

      {/* FAB */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 size-16 bg-[#ff2e00] text-white rounded-full shadow-xl shadow-[#ff2e00]/30 flex items-center justify-center z-50 hover:scale-110 active:scale-95 transition-all duration-300 group"
      >
        <Plus className="text-3xl font-bold group-hover:rotate-90 transition-transform" />
      </button>

      {/* Footer */}
      <footer className="bg-slate-50 px-6 pt-16 pb-8 border-t border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 max-w-6xl mx-auto">
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Product</h3>
                <ul className="flex flex-col gap-3">
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Features</a></li>
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Templates</a></li>
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Showcase</a></li>
                </ul>
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Company</h3>
                <ul className="flex flex-col gap-3">
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">About</a></li>
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Blog</a></li>
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Careers</a></li>
                </ul>
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Legal</h3>
                <ul className="flex flex-col gap-3">
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Privacy</a></li>
                    <li><a className="text-sm font-medium text-slate-600 hover:text-[#ff2e00] transition-colors" href="#">Terms</a></li>
                </ul>
            </div>
             <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Social</h3>
                <div className="flex gap-4">
                    <Globe className="text-slate-400 hover:text-[#ff2e00] cursor-pointer" size={20} />
                    <MousePointer2 className="text-slate-400 hover:text-[#ff2e00] cursor-pointer" size={20} />
                </div>
            </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-slate-200 pt-8 max-w-6xl mx-auto">
            <div className="flex items-center gap-2 grayscale opacity-50">
                <div className="bg-slate-900 h-6 w-6 rounded flex items-center justify-center">
                    <Zap className="text-white" size={12} fill="white" />
                </div>
                <span className="font-bold tracking-tight text-sm text-slate-900">VISIONS</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">© 2026 Visions Inc. All rights reserved. Made for creators by creators.</p>
        </div>
      </footer>

      {/* Modal - Light Theme */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-black/5 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-10">
              <h3 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight text-slate-900">
                <Sparkles className="text-[#ff2e00]" />
                Create with AI
              </h3>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setGeneratedThumbnail(null);
                  setPrompt('');
                }}
                className="text-slate-400 hover:text-slate-900 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8">
              {!generatedThumbnail ? (
                <>
                  {isGenerating && queuePosition && (
                    <div className="mb-6 bg-[#ff2e00]/5 border border-[#ff2e00]/20 rounded-xl p-6 flex flex-col items-center text-center">
                      <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden mb-4">
                        <div className="h-full bg-[#ff2e00] animate-pulse" style={{width: '60%'}}></div>
                      </div>
                      <span className="text-[#ff2e00] font-bold uppercase tracking-widest text-xs mb-1">Queue Position #{queuePosition}</span>
                      <p className="text-slate-500 text-sm">Designing your masterpiece...</p>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-3 text-slate-500">Describe Your Video</label>
                      <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="E.g., A shocked gamer face on left, neon red background, text says 'IMPOSSIBLE WIN' in bold white font..."
                        className="w-full bg-slate-50 border border-black/10 rounded-xl p-4 h-40 resize-none focus:outline-none focus:border-[#ff2e00] focus:ring-1 focus:ring-[#ff2e00] transition-all placeholder:text-slate-400 text-slate-900 text-sm leading-relaxed"
                        disabled={isGenerating}
                      />
                    </div>

                    <button
                      onClick={handleGenerateThumbnail}
                      disabled={isGenerating || !prompt.trim()}
                      className="w-full bg-[#ff2e00] hover:bg-[#d42600] text-white px-6 py-4 rounded-xl font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-[#ff2e00]/20"
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Generate Design
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Quick Starters</p>
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                        onClick={() => setPrompt('Gaming video with dramatic lighting, shocked expression, neon purple and cyan colors')}
                        className="text-left bg-white border border-black/5 rounded-xl p-4 hover:border-[#ff2e00]/50 transition-colors group shadow-sm"
                        >
                        <div className="font-bold text-sm mb-1 text-slate-900 group-hover:text-[#ff2e00]">Gaming Style</div>
                        <div className="text-xs text-slate-500">Dramatic, neon colors</div>
                        </button>
                        <button 
                        onClick={() => setPrompt('Tech review thumbnail with clean minimalist design, product in focus, blue gradient background')}
                        className="text-left bg-white border border-black/5 rounded-xl p-4 hover:border-[#ff2e00]/50 transition-colors group shadow-sm"
                        >
                        <div className="font-bold text-sm mb-1 text-slate-900 group-hover:text-[#ff2e00]">Tech Review</div>
                        <div className="text-xs text-slate-500">Clean, minimalist</div>
                        </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-6 animate-in zoom-in-95 duration-300">
                  <div className="bg-slate-50 border border-[#ff2e00]/20 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                        <CheckCircle className="text-[#ff2e00]" />
                    </div>
                    <h4 className="font-bold mb-4 flex items-center gap-2 uppercase text-sm tracking-widest text-slate-900">
                      AI Generated Concept
                    </h4>
                    <div className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed font-mono bg-white p-4 border border-black/5 rounded-xl">
                      {generatedThumbnail}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setGeneratedThumbnail(null);
                        setPrompt('');
                      }}
                      className="flex-1 bg-white border border-black/10 px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-slate-50 transition-all text-slate-900"
                    >
                      Reset
                    </button>
                    <button className="flex-1 bg-[#ff2e00] hover:bg-[#d42600] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#ff2e00]/20">
                      <Download size={18} />
                      Export
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
        </>
      )}
    
    </div>
  );
};

export default ThumbnailGenerator;
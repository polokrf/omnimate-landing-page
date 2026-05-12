'use client'

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const LoadingPage = () => {
  const [progress, setProgress] = useState(0);

  // Simulate progress bar movement
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-neutral/10 blur-[100px] rounded-full animate-pulse"></div>

      <div className="z-10 flex flex-col items-center space-y-8">
        {/* Animated Logo/Icon */}
        <div className="relative">
          <div className="absolute inset-0 border-2 border-neutral/20 rounded-full animate-ping opacity-25"></div>
          <div className="bg-slate-900 p-6 rounded-full border border-white/10 shadow-2xl relative">
            <Loader2 size={40} className="text-neutral animate-spin" />
          </div>
        </div>

        {/* Brand Name & Status */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-neutral tracking-[0.3em] uppercase">
            Omnimate
          </h2>
          <p className="text-neutral/40 text-xs tracking-widest uppercase animate-pulse">
            Initializing Automation...
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <div
            className="absolute top-0 left-0 h-full bg-neutral transition-all duration-300 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Percentage Label */}
        <span className="text-[10px] text-neutral/30 font-mono">
          {progress}% COMPLETE
        </span>
      </div>

      {/* Decorative Corner Accents */}
      <div className="absolute top-10 left-10 w-4 h-4 border-t-2 border-l-2 border-white/10"></div>
      <div className="absolute bottom-10 right-10 w-4 h-4 border-b-2 border-r-2 border-white/10"></div>
    </div>
  );
};

export default LoadingPage;

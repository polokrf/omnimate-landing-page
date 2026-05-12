'use client'
import React from 'react';
import { Ghost, ShieldAlert, WifiOff } from 'lucide-react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neutral/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-900/20 blur-[150px] rounded-full"></div>

      {/* Main Error Content */}
      <div className="text-center z-10 space-y-6">
        {/* Animated Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-neutral/20 blur-xl rounded-full animate-pulse"></div>
            <Ghost
              size={80}
              className="text-neutral relative animate-bounce duration-[3000ms]"
            />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-[120px] md:text-[180px] font-black text-white/5 leading-none select-none">
          404
        </h1>

        {/* Message */}
        <div className="space-y-2 -mt-10 md:-mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral">
            System connection lost
          </h2>
          <p className="text-neutral/40 max-w-sm mx-auto text-sm md:text-base leading-relaxed">
            The automation path you're looking for doesn't exist or has been
            moved to a private server.
          </p>
        </div>

        {/* Status Indicators */}
        <div className="pt-12 flex items-center justify-center gap-8 text-neutral/20">
          <div className="flex flex-col items-center gap-2">
            <ShieldAlert size={20} />
            <span className="text-[10px] uppercase tracking-[0.2em]">
              Secure
            </span>
          </div>
          <div className="h-8 w-[1px] bg-white/5"></div>
          <div className="flex flex-col items-center gap-2">
            <WifiOff size={20} />
            <span className="text-[10px] uppercase tracking-[0.2em]">
              Offline
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Footer Text */}
      <div className="absolute bottom-10 text-[10px] uppercase tracking-[0.4em] text-neutral/20">
        Omnimate Internal Protocol // 000-X
      </div>
    </div>
  );
};

export default ErrorPage;

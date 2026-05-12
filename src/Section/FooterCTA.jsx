import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const FooterCTA = () => {
  return (
    <section className="  relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-neutral/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-neutral mb-6 tracking-tight leading-[1.1] md:flex flex-col">
          <span> Ready to build your</span> 
          <span className="text-neutral/90">automation infrastructure?</span>
        </h2>

        {/* Subtext */}
        <p className="text-neutral/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Tell us about your business. We'll identify exactly what's holding you
          back and show you how we fix it, within 24 hours.
        </p>

        {/* Action Buttons */}
        <div className=" cursor-pointer flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="  group relative px-8 py-4 bg-neutral text-slate-950 font-bold rounded-full transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-xl shadow-neutral/10">
            Start a Project
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <a
            href="#"
            className="flex items-center gap-2 text-neutral/80 hover:text-neutral font-medium transition-colors border-b border-transparent hover:border-neutral/30 pb-1"
          >
            <MessageCircle size={20} className="text-neutral" />
            or message us on WhatsApp
          </a>
        </div>
      </div>

      {/* Subtle Bottom Border/Divider */}
      <div className="max-w-6xl mx-auto mt-24 border-t border-white/5"></div>
    </section>
  );
};

export default FooterCTA;

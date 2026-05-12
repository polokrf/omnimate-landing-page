import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className=" relative bg-[url('https://i.ibb.co/tg8SHzq/Gemini-Generated-Image-r0ortrr0ortrr0or.png')] bg-cover bg-center bg-no-repeat h-full md:h-[600px] w-full  py-4">
      <div className="absolute inset-0 bg-black/60"></div>
      <div
        data-aos="fade-down"
        data-aos-delay="200"
        data-aos-duration="1200"
        className=" z-40 md:max-w-7xl h-[600px] w-full md:space-y-4 space-y-2 mx-auto lg:px-6 px-2 flex flex-col items-center justify-center"
      >
        <div className="text-center md:max-w-[700px] w-full backdrop-blur-[2px] bg-white/5 p-8 rounded-3xl border border-white/10">
          <h5 className="text-blue-400 font-bold tracking-widest uppercase text-xs mb-3">
            Omnimate | Automation Infrastructure
          </h5>

          <h1 className="text-white text-4xl lg:text-6xl flex flex-col font-extrabold leading-tight tracking-tight">
            <span>We Build the</span>
            <span className="text-blue-500">Infrastructure That</span>
            <span>
              Runs Your Business<span className="animate-pulse">_</span>
            </span>
          </h1>

          <p className="text-slate-200 font-medium mt-4 text-lg leading-relaxed">
            We design and ship AI automation, SaaS products, and high-converting
            websites — so your team can focus on what matters most.
          </p>
        </div>

        {/* Buttons */}
        <div className=" z-40 flex items-center space-x-4 mt-4">
          <button className="bg-blue-600 cursor-pointer text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-500">
            Start a Project
          </button>

          <button className="p-3 border cursor-pointer border-white/30 text-white hover:bg-white hover:text-black rounded-full transition-all duration-300 backdrop-blur-md">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;

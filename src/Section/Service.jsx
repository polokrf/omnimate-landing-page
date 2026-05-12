import { Bot, Globe, MessageSquareCode } from 'lucide-react';
import React from 'react';

const Service = () => {
  const services = [
    {
      icon: <Bot size={28} className="text-blue-400" />,
      title: 'AI Automation',
      des: 'Custom AI agents and workflow automation that eliminate repetitive tasks and scale your operations effortlessly.',
    },
    {
      icon: <MessageSquareCode size={28} className="text-blue-400" />,
      title: 'SaaS Products',
      des: 'End-to-end SaaS development from MVP to scale. Modern architecture built for performance and growth.',
    },
    {
      icon: <Globe size={28} className="text-blue-400" />,
      title: 'Web Design & Development',
      des: 'High-converting websites with premium aesthetics. From landing pages to complex web applications.',
    },
  ];

  return (
    <div className="space-y-4 md:mt-20 mt-10 " id="services">
      <div className=" text-center md:text-left">
        <h4 className="bg-white/10 backdrop-blur-md inline-block text-blue-400 border rounded-xl p-1 px-3 border-white/20  capitalize text-xs font-semibold tracking-widest">
          Our Service
        </h4>
      </div>

      {/* title and subtitle */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 text-center md:text-left">
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white capitalize leading-tight">
            What we can <br /> do for you
          </h2>
        </div>
        <div className="md:max-w-md">
          <p className="text-slate-400">
            From strategy to execution, we deliver solutions that drive real
            business results.
          </p>
          <button className=" cursor-pointer hidden md:block py-2 px-6 border border-blue-500/50 text-white rounded-full hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 mt-4 text-sm font-medium">
            See our service
          </button>
        </div>
      </div>

      {/* Services Grid with Animated Borders */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 justify-center items-center  gap-3">
        {services.map((service, i) => (
          <div
            data-aos="fade-right"
            data-aos-duration="800"
            
            className={`group relative p-[1px] rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] ${i === services.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            key={i}
          >
            {/* The Animated Border Gradient */}
            <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#1e293b_0%,#1e293b_40%,#2563eb_50%,#1e293b_60%,#1e293b_100%)]  opacity-100 transition-opacity duration-500" />

            {/* Card Content */}
            <div className="relative py-8 px-4  text-white shadow-2xl rounded-2xl space-y-4 bg-slate-950/90 backdrop-blur-xl h-full border border-white/10">
              <div className="p-3 bg-blue-500/10 w-fit rounded-lg border border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                {service?.icon}
              </div>
              <h3 className="text-xl font-bold tracking-tight">
                {service?.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service?.des}
              </p>
            </div>
          </div>
        ))}
        <button className=" md:hidden cursor-pointer block py-2 px-6 border border-blue-500/50 text-white rounded-full hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 mt-4 text-sm font-medium">
          See our service
        </button>
      </div>
    </div>
  );
};

export default Service;

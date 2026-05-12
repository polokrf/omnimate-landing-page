import React from 'react';
import { Search, PenTool, Cpu, BarChart3, ArrowRight } from 'lucide-react';

const HowWeBuild = () => {
  const steps = [
    {
      id: '01',
      title: 'Audit',
      icon: <Search size={22} />,
      des: 'We analyze your current ops and identify automation opportunities.',
    },
    {
      id: '02',
      title: 'Architect',
      icon: <PenTool size={22} />,
      des: 'Design custom infrastructure tailored to your growth trajectory.',
    },
    {
      id: '03',
      title: 'Automate',
      icon: <Cpu size={22} />,
      des: 'Deploy AI agents and workflows that eliminate repetitive tasks.',
    },
    {
      id: '04',
      title: 'Scale',
      icon: <BarChart3 size={22} />,
      des: 'Continuous optimization as your business expands globally.',
    },
  ];

  return (
    <div className="md:mt-20 mt-10 " id="work">
      {/* Header Section */}
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] text-blue-400 font-bold tracking-widest uppercase">
            Process
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight italic">
          How We <span className="text-blue-500">Build</span>
        </h2>
        <p className="text-slate-500 font-medium tracking-[0.3em] uppercase text-[10px]">
          Direct • Systematic • Repeatable
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 relative">
        {steps.map((step, i) => (
          <div
            data-aos="zoom-in"
            data-aos-duration="800"
            key={i}
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-20 transition duration-500 blur"></div>

            {/* Main Card */}
            <div className="relative h-full bg-[#0d0d0e] border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between mb-8">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                  {step.icon}
                </div>
                <span className="text-4xl font-black text-white/5 group-hover:text-blue-500/10 transition-colors tracking-tighter">
                  {step.id}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {step.title}
                </h3>
                <div className="w-8 h-[2px] bg-blue-500/50 group-hover:w-full transition-all duration-500"></div>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  {step.des}
                </p>
              </div>
            </div>

            {i !== steps.length - 1 && (
              <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20 items-center justify-center">
                <ArrowRight
                  className="text-white/10 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300"
                  size={24}
                  strokeWidth={1.5}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowWeBuild;

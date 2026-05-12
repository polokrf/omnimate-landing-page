import React from 'react';

const About = () => {
  return (
    <div className="md:mt-20 mt-10  " id='about'>
      {/* Header Section */}
      <div className="md:bg-slate-950/90 backdrop-blur-xl h-[220px] md:border border-white/10 w-full md:shadow-2xl rounded-2xl text-center flex flex-col justify-center items-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-neutral tracking-tight">
          About us
        </h1>
        <p className="text-neutral/80 max-w-md mx-auto leading-relaxed">
          The customer call is the voice of the enterprise. <br />
          We make tools for better conversation.
        </p>
      </div>

      {/* Main Content */}
      <div className=" md:mt-12 flex flex-col-reverse md:flex-row items-center justify-between md:gap-6 gap-3">
        {/* Text Content */}
        <div className="space-y-6">
          <div className=" text-center md:text-left">
            <h3 className="capitalize text-neutral font-bold text-3xl md:text-4xl leading-tight  ">
              Why businesses <br className="hidden md:block" /> choose Omnimate
            </h3>
          </div>

          <div className="space-y-4">
            {/* Card 1 */}
            <div className="bg-neutral p-6 rounded-2xl hover:scale-[1.02] transition-transform duration-300 shadow-lg">
              <h4 className="font-bold text-xl mb-2 text-slate-900">
                We go out and find clients ourselves.
              </h4>
              <p className="text-slate-700">
                LeadScout scrapes Google Maps, JustDial, and IndiaMART daily.
                50K+ businesses delivered straight to your dashboard.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl hover:scale-[1.02] transition-transform duration-300">
              <h4 className="text-neutral font-bold text-xl mb-2">
                Delivered within 5 business days.
              </h4>
              <p className="text-neutral/70">
                Website, automation, or marketing. Quality-checked and handed
                off within 5 days. No slow agencies, no endless revisions.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl hover:scale-[1.02] transition-transform duration-300">
              <h4 className="text-neutral font-bold text-xl mb-2">
                One client. 3–4 revenue streams.
              </h4>
              <p className="text-neutral/70">
                A website client becomes an SEO retainer, then an automation
                build. One acquisition unlocks multiple recurring opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Animation Section */}
        <div className="relative flex justify-center items-center py-4 md:py-10">
          {/* Animated Rings */}
          <div className="relative md:w-[400px] md:h-[400px] w-[250px] h-[250px] flex justify-center items-center">
            {/* Outer Ring */}
            <div className="absolute inset-0 border-2 border-dotted rounded-full border-neutral/30 animate-[spin_10s_linear_infinite]"></div>

            {/* Middle Ring */}
            <div className="absolute inset-8 border-2 border-dotted rounded-full border-neutral/20 animate-[spin_6s_linear_infinite_reverse]"></div>

            {/* Inner Ring */}
            <div className="absolute inset-16 border-2 border-dotted rounded-full border-neutral/10 animate-[spin_4s_linear_infinite]"></div>

            {/* Center Content */}
            <div className="z-10 bg-slate-950 p-6 rounded-full border border-white/10 shadow-xl">
              <h4 className="text-neutral font-bold tracking-widest uppercase text-sm md:text-base">
                Omnimate
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

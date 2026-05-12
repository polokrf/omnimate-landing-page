import React from 'react';
// Changed 'Instagram' to 'Instagram' (standard) and ensured others are correct
import {
  Send,
  Mail,
  MessageCircle,
  CheckCircle2,
  Globe,
  Phone,
} from 'lucide-react';

const data = [
  'Improve usability of your product',
  'Engage users at a higher level and outperform competition',
  'Reduce the onboarding time and improve sales',
  'Balance user needs with your business goal',
];
const ContactUs = () => {
  return (
    <div className="min-h-screen md:mt-20 mt-10  pb-20" id="contact">
      {/* Header Section */}
      <div className="text-center space-y-4 mb-16">
        <span className="uppercase tracking-[0.2em] text-sm font-semibold text-neutral/60">
          Contact Us
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-neutral">
          Start a project
        </h1>
        <p className="text-neutral/70 max-w-xl mx-auto">
          Fill out the form below or message us directly. We review every
          message and respond within one business day.
        </p>
      </div>

      <div className=" grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side: Form */}
        <div className="space-y-6">
          <form
            data-aos="fade-down"
            data-aos-duration="800"
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-neutral font-medium text-sm">
                  Your name *
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-neutral outline-none focus:border-neutral/50 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-neutral font-medium text-sm">
                  Email address *
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-neutral outline-none focus:border-neutral/50 transition-all"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-neutral font-medium text-sm">
                  WhatsApp number
                </label>
                <input
                  type="text"
                  placeholder="WhatsApp number"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-neutral outline-none focus:border-neutral/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-neutral font-medium text-sm">
                  Project type
                </label>
                <select className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-neutral outline-none focus:border-neutral/50 transition-all appearance-none cursor-pointer">
                  <option className="bg-slate-950">Select a service</option>
                  <option className="bg-slate-950">
                    Web Design & Development
                  </option>
                  <option className="bg-slate-950">AI Automation</option>
                  <option className="bg-slate-950">Marketing & SEO</option>
                  <option className="bg-slate-950">SaaS Product</option>
                  <option className="bg-slate-950">LeadScout Access</option>
                  <option className="bg-slate-950">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-neutral font-medium text-sm">
                Tell us about your business *
              </label>
              <textarea
                rows="4"
                placeholder="Enter Your Message"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-neutral outline-none focus:border-neutral/50 transition-all resize-none"
                required
              ></textarea>
            </div>

            <p className="text-xs text-neutral/50 italic">
              * Required fields. We respond within 24 hours.
            </p>

            <button className=" cursor-pointer w-full bg-neutral text-slate-950 font-bold py-4 rounded-xl hover:opacity-90 transition-all flex justify-center items-center gap-2 group">
              Send Your Request
              <Send
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>

          {/* Quick Contact Footer */}
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="bg-neutral/10 p-3 rounded-full text-neutral">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-neutral">
                  Prefer WhatsApp?
                </p>
                <p className="text-xs text-neutral/60 text-nowrap">
                  Message us directly. We respond fast.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-neutral/10 p-3 rounded-full text-neutral">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-neutral">Email us</p>
                <p className="text-xs text-neutral/60">
                  omnimate.work@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Info & Benefits */}
        <div className="space-y-12">
          {/* Value Propositions */}
          <div
            data-aos="fade-down"
            data-aos-duration="800"
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-neutral">
              With our services you can
            </h3>
            <div className="space-y-4">
              {data.map((text, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <CheckCircle2
                    className="text-neutral shrink-0 mt-1"
                    size={20}
                  />
                  <p className="text-neutral/80 group-hover:text-neutral transition-colors">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details Grid */}
          <div
            data-aos="fade-down"
            data-aos-duration="800"
            className="grid grid-cols-2 gap-8"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-neutral">
                <Mail size={16} />
                <h4 className="font-bold">Email</h4>
              </div>
              <div className="text-sm text-neutral/60 space-y-1">
                <p>omnimate.work@gmail.com</p>
                <p>omnimate.ai@gmail.com</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-neutral">
                <Globe size={16} />
                <h4 className="font-bold">Follow us</h4>
              </div>
              <div className="text-sm text-neutral/60 space-y-1">
                <p>omnimate.ai</p>
                <p>omnimateai</p>
              </div>
            </div>
          </div>

          {/* Response Guarantee Box */}
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex items-center gap-5"
          >
            <div className="h-12 w-12 rounded-full border-2 border-neutral/20 flex items-center justify-center text-neutral font-bold text-sm shrink-0">
              24h
            </div>
            <div>
              <h4 className="text-neutral font-bold">24-hour response</h4>
              <p className="text-sm text-neutral/60">
                We review every message and respond within one business day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

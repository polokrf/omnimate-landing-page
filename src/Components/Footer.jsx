import React from 'react';
// Replaced Instagram/Twitter with standard icons to avoid export errors
import {
  Globe,
  Mail,
  Phone,
  ChevronDown,
  Camera,
  Share2,
  MessageSquare,
} from 'lucide-react';

const icons = [
  { icon: <Camera size={18} />, label: 'Instagram' },
  { icon: <Share2 size={18} />, label: 'X' },
  { icon: <MessageSquare size={18} />, label: 'Reddit' },
  { icon: <Globe size={18} />, label: 'Web' },
];
const Footer = () => {
  return (
    <footer className="bg-slate-950 text-neutral pt-20 pb-10 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold tracking-tighter">OMNIMATE</h2>
            <p className="text-neutral/60 max-w-sm leading-relaxed">
              AI automation, web design, and digital growth for businesses that
              want to dominate their market.
            </p>
            <div className="space-y-2 text-sm text-neutral/50">
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>omnimate.work@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>+91 80882 14387</span>
              </div>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-neutral/40">
              Solutions
            </h4>
            <ul className="space-y-4 text-neutral/70 text-sm">
              <li className="hover:text-neutral cursor-pointer transition-colors">
                Web Design & Development
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                AI Automation
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                Marketing & SEO
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                SaaS Products
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                LeadScout
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-neutral/40">
              Company
            </h4>
            <ul className="space-y-4 text-neutral/70 text-sm">
              <li className="hover:text-neutral cursor-pointer transition-colors">
                Work
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                About
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                Contact
              </li>
              <li className="hover:text-neutral cursor-pointer transition-colors">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Language Selector */}
          <div className="flex justify-start lg:justify-end">
            <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-all h-fit">
              <Globe size={16} />
              <span>English</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Copyright */}
          <div className="text-neutral/40 text-sm order-3 md:order-1">
            © 2026 Omnimate. All rights reserved.
          </div>

          {/* Social Icons - Fixed Version */}
          <div className="flex items-center gap-3 order-1 md:order-2">
            {icons.map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-neutral hover:text-slate-950 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Secondary Links */}
          <div className="flex gap-6 text-sm text-neutral/40 order-2 md:order-3">
            <span className="hover:text-neutral cursor-pointer">Terms</span>
            <span className="hover:text-neutral cursor-pointer">Privacy</span>
            <span className="hover:text-neutral cursor-pointer">Cookies</span>
            <span className="font-medium text-neutral/60">omnimate.org</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

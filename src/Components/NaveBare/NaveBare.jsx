'use client'

import { Menu, X, ArrowRight} from 'lucide-react';
import Link from 'next/link';

import React, { useEffect, useState } from 'react';

const NaveBare = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  
  const navLinks = (
    <>
      
      <li>
        <a href="#services">Services</a>
      </li>
      <li>
        <a href="#work">Work</a>
      </li>
      <li>
        <a href="#about">About</a>
      </li>
      <li>
        <a href="#contact">contact</a>
      </li>
    </>
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return window.removeEventListener('scroll', handleScroll);
  }, []);
  // 
  return (
    <nav
      className={`fixed w-full z-50 py-4 bg-primary border-b border-secondary backdrop-blur-md ${scrolled && 'py-3 bg-secondary backdrop-blur-md border-b border-slate-800'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-neutral font-black text-xl italic">O</span>
          </div>
          <Link href={'/'} className="text-neutral text-xl font-bold tracking-tight">
            Omnimate
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden text-neutral md:flex items-center gap-10">
          <ul className="flex gap-8 text-sm font-medium">{navLinks}</ul>

          {/* LeadScout Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary border border-accent/20 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral">
              LeadScout
            </span>
          </div>

          {/* CTA Button */}
          <button className="bg-neutral cursor-pointer text-primary px-6 py-2.5 rounded-full text-sm font-bold hover:bg-accent hover:text-neutral transition-all duration-300 shadow-md">
            Start a Project
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-neutral">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-secondary border-b border-slate-800 p-6 md:hidden flex flex-col gap-4 text-neutral">
            {navLinks}

            <button className="bg-accent  cursor-pointer text-white p-2 rounded-sm font-bold w-full">
              Start a Project
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NaveBare;
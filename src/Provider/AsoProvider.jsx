'use client';

import React, { useState } from 'react';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function AosProvider({ children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
     setMounted(true);
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);
  if (!mounted) return null;

  return <>{children}</>;

  
}

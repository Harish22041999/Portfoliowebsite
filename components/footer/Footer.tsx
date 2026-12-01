'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { personalData } from '@/data/personal';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#C8DCEB] bg-white text-xs text-[#486581] print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E4EEF7]">
          
          {/* Identity */}
          <div className="space-y-1 text-center md:text-left">
            <div className="font-heading font-bold text-sm sm:text-base text-[#0B192C]">
              {personalData.name}
            </div>
            <div className="text-xs text-[#486581]">
              Geospatial Engineering · Earth Observation · Spatial AI
            </div>
          </div>

          {/* Quick Footer Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <Link href="/#work" className="hover:text-[#0369A1] transition-colors">
              Work
            </Link>
            <Link href="/#research" className="hover:text-[#0369A1] transition-colors">
              Research
            </Link>
            <Link href="/#publications" className="hover:text-[#0369A1] transition-colors">
              Publications
            </Link>
            <Link href="/#about" className="hover:text-[#0369A1] transition-colors">
              About
            </Link>
            <Link href="/resume" className="hover:text-[#0369A1] transition-colors">
              Resume
            </Link>
            <Link href="/#contact" className="hover:text-[#0369A1] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Return to top */}
          <div>
            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#C8DCEB] hover:border-[#0284C7] text-[#243B53] hover:text-[#0369A1] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Copyright & Disclaimer Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#486581]">
          <div>
            &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved. Registered Software Copyright: SW-17836/2026-CO.
          </div>
          <div className="font-mono text-[10px] text-[#486581]/80">
            ENGINEERED WITH NEXT.JS · TYPESCRIPT · THREE.JS · TAILWIND CSS
          </div>
        </div>

      </div>
    </footer>
  );
}

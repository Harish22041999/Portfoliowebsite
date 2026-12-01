'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Work', href: '/#work' },
  { label: 'Research', href: '/#research' },
  { label: 'Publications', href: '/#publications' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 print:hidden ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#C8DCEB] py-3.5 shadow-sm'
          : 'bg-[#EFF5FA]/75 backdrop-blur-md py-5 border-b border-[#C8DCEB]/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center space-x-2 group focus-visible:outline-hidden"
          >
            <span className="font-heading font-bold tracking-wider text-sm sm:text-base text-[#0B192C]">
              HARISH <span className="text-[#0284C7]">/</span> GEOAI
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-medium tracking-wide text-[#486581] hover:text-[#0B192C] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <Link
              href="/resume"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#C8DCEB] bg-white/95 text-[#0B192C] hover:border-[#0284C7]/60 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Resume</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center space-x-1 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0369A1] text-white hover:bg-[#0284C7] transition-colors shadow-sm"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-[#0B192C] hover:bg-[#DCEBF7]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-[#C8DCEB] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium py-2 border-b border-[#C8DCEB]/60 text-[#0B192C]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col space-y-2">
              <Link
                href="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-lg text-xs font-medium border border-[#C8DCEB] bg-[#EFF5FA] text-[#0B192C]"
              >
                <FileText className="w-4 h-4 text-[#0284C7]" />
                <span>View Full Resume</span>
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-1.5 w-full py-2.5 rounded-lg text-xs font-semibold bg-[#0369A1] text-white"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

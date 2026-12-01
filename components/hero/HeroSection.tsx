'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUpRight, Award, Compass, ShieldCheck } from 'lucide-react';
import { personalData } from '@/data/personal';

function EarthLoadingBar() {
  const [percent, setPercent] = React.useState(18);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 98) {
          clearInterval(timer);
          return 98;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 60);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[450px] sm:h-[550px] lg:h-full lg:min-h-[720px] flex items-center justify-center p-4">
      <div className="w-72 max-w-[85vw] p-6 rounded-2xl border border-[#C8DCEB] bg-white/95 backdrop-blur-sm space-y-3.5 shadow-xl">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#486581] uppercase tracking-wider text-[11px]">Loading 3D Earth</span>
          <span className="text-[#0284C7] font-bold">{percent}%</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-[#E0F2FE] rounded-full overflow-hidden border border-[#C8DCEB]">
          <div
            className="h-full bg-gradient-to-r from-[#0369A1] to-[#38BDF8] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="text-[10px] font-mono text-[#486581] flex justify-between">
          <span>INITIALIZING SPATIAL TWIN</span>
          <span>NASA VISIBLE EARTH</span>
        </div>
      </div>
    </div>
  );
}

const RealisticEarth = dynamic(
  () => import('./RealisticEarth').then((mod) => mod.RealisticEarth),
  {
    ssr: false,
    loading: () => <EarthLoadingBar />,
  }
);

export function HeroSection() {
  return (
    <section
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 overflow-hidden bg-[linear-gradient(180deg,#EFF5FA_0%,#DCEBF7_44%,#1E4976_75%,#091526_100%)] lg:bg-[linear-gradient(106deg,#EFF5FA_0%,#DCEBF7_38%,#1E4976_70%,#091526_100%)]"
    >
      
      {/* Orbital Dawn 3D Earth Container (transparent over stratospheric-to-ocean gradient) */}
      <div className="hidden lg:flex absolute top-0 right-0 bottom-0 w-[56vw] xl:w-[58vw] h-full z-0 items-center justify-center pointer-events-none overflow-hidden bg-transparent">
        <RealisticEarth />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Crisp Editorial Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 sm:space-y-8 z-20 pointer-events-auto py-4 sm:py-8">
            
            {/* Small subtle label */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] sm:text-xs font-mono tracking-widest uppercase text-[#0284C7] font-semibold">
                GEOSPATIAL ENGINEER · SPATIAL AI · EARTH OBSERVATION
              </span>
            </div>

            {/* Balanced Display Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold tracking-[-0.025em] text-[#0B192C] leading-[1.06]">
                Spatial Intelligence, Built for Earth.
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#243B53] font-normal leading-relaxed max-w-xl">
              Geospatial digital twins, 3D hydrodynamics, and Earth-observation pipelines—bridging deep satellite science with high-performance web graphics.
            </p>

            {/* Display Name & Role */}
            <div className="pt-1 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0369A1] to-[#38BDF8] flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-md">
                MH
              </div>
              <div>
                <div className="font-heading font-bold text-base sm:text-lg text-[#0B192C]">
                  {personalData.name}
                </div>
                <div className="text-xs text-[#486581] font-mono">
                  PhD in Remote Sensing &amp; GIS · Senior GIS Analyst
                </div>
              </div>
            </div>

            {/* Clean Apple-style CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#work"
                className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#0369A1] hover:bg-[#0284C7] text-white shadow-md shadow-[#0369A1]/25 transition-all active:scale-95"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-4 h-4" />
              </Link>

              <Link
                href="#about"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-sm font-medium border border-[#C8DCEB] bg-white/95 hover:bg-white hover:border-[#0284C7]/50 text-[#0B192C] transition-all shadow-xs"
              >
                <span>About Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#486581]" />
              </Link>
            </div>

          </div>

          {/* Mobile / Tablet 3D Earth (< lg) */}
          <div className="block lg:hidden relative w-full flex items-center justify-center pointer-events-none z-10">
            <RealisticEarth />
          </div>

          {/* Desktop Spacer */}
          <div className="hidden lg:block lg:col-span-6 pointer-events-none" />

        </div>
      </div>

      {/* Three Clean, High-Contrast Credibility Indicators Below Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 z-20 relative">
        <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-[#C8DCEB] px-5 py-4 sm:px-6 sm:py-5 shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 text-xs">
            
            <div className="flex items-center space-x-3 text-[#243B53]">
              <div className="w-8 h-8 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div>
                <span className="block font-bold text-[#0B192C]">PhD · Remote Sensing &amp; GIS</span>
                <span className="text-[11px] text-[#486581]">Tamil Nadu Agricultural University</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[#243B53]">
              <div className="w-8 h-8 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div>
                <span className="block font-bold text-[#0B192C]">Senior GIS Analyst</span>
                <span className="text-[11px] text-[#486581]">Dronix Technologies (Aero360)</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[#243B53]">
              <div className="w-8 h-8 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div>
                <span className="block font-bold text-[#0B192C]">DGCA Commercial Drone Pilot</span>
                <span className="text-[11px] text-[#486581]">Govt. of India · Valid through 2034</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

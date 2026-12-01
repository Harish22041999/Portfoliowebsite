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
    <div className="w-full h-[400px] sm:h-[480px] lg:h-[520px] xl:h-[580px] flex items-center justify-center p-4">
      <div className="w-72 max-w-[85vw] p-6 rounded-2xl border border-[#DDD6EC] bg-white/95 backdrop-blur-sm space-y-3.5 shadow-xl">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#6D678A] uppercase tracking-wider text-[11px]">Loading 3D Earth</span>
          <span className="text-[#6D28D9] font-bold">{percent}%</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-[#EAE6F4] rounded-full overflow-hidden border border-[#DDD6EC]">
          <div
            className="h-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="text-[10px] font-mono text-[#6D678A] flex justify-between">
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
    <section className="relative min-h-[94vh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 overflow-hidden bg-[#F2F0F7]">
      
      {/* Soft radial indigo ambiance */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6D28D9]/[0.07] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Crisp Editorial Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 sm:space-y-7 z-20">
            
            {/* Small subtle label */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] sm:text-xs font-mono tracking-widest uppercase text-[#6D28D9] font-semibold">
                GEOSPATIAL ENGINEER · SPATIAL AI · EARTH OBSERVATION
              </span>
            </div>

            {/* Tight, balanced Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-black tracking-tight text-[#1E1B2E] leading-[1.05]">
                Spatial Intelligence, Built for Earth.
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg lg:text-xl text-[#3D3759] font-normal leading-relaxed max-w-xl">
              Geospatial digital twins, 3D hydrodynamics, and Earth-observation pipelines—bridging deep satellite science with high-performance web graphics.
            </p>

            {/* Display Name & Role */}
            <div className="pt-1 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#5B21B6] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-md">
                MH
              </div>
              <div>
                <div className="font-heading font-bold text-base sm:text-lg text-[#1E1B2E]">
                  {personalData.name}
                </div>
                <div className="text-xs text-[#6D678A] font-mono">
                  PhD in Remote Sensing &amp; GIS · Senior GIS Analyst
                </div>
              </div>
            </div>

            {/* Clean Apple-style CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="#work"
                className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#5B21B6] hover:bg-[#6D28D9] text-white shadow-md shadow-[#5B21B6]/20 transition-all active:scale-95"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-4 h-4" />
              </Link>

              <Link
                href="#about"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-sm font-medium border border-[#DDD6EC] bg-white hover:border-[#6D28D9]/40 text-[#1E1B2E] transition-all shadow-xs"
              >
                <span>About Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#6D678A]" />
              </Link>
            </div>

          </div>

          {/* Right Column: Clean Framed Cosmic 3D Earth (fully visible, zero contrast collision) */}
          <div className="lg:col-span-6 relative">
            <div className="w-full rounded-3xl overflow-hidden border border-[#DDD6EC] bg-gradient-to-br from-[#1C1635] via-[#130F26] to-[#0B0816] shadow-2xl">
              <RealisticEarth />
            </div>
          </div>

        </div>
      </div>

      {/* Three Clean, High-Contrast Credibility Indicators Below Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 z-20 relative">
        <div className="rounded-2xl bg-white/95 border border-[#DDD6EC] px-5 py-4 sm:px-6 sm:py-5 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 text-xs">
            
            <div className="flex items-center space-x-3 text-[#3D3759]">
              <div className="w-8 h-8 rounded-full bg-[#EDE9FE] border border-[#DDD6EC] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4 text-[#6D28D9]" />
              </div>
              <div>
                <span className="block font-bold text-[#1E1B2E]">PhD · Remote Sensing &amp; GIS</span>
                <span className="text-[11px] text-[#6D678A]">Tamil Nadu Agricultural University</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[#3D3759]">
              <div className="w-8 h-8 rounded-full bg-[#EDE9FE] border border-[#DDD6EC] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 text-[#6D28D9]" />
              </div>
              <div>
                <span className="block font-bold text-[#1E1B2E]">Senior GIS Analyst</span>
                <span className="text-[11px] text-[#6D678A]">Dronix Technologies (Aero360)</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[#3D3759]">
              <div className="w-8 h-8 rounded-full bg-[#EDE9FE] border border-[#DDD6EC] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#6D28D9]" />
              </div>
              <div>
                <span className="block font-bold text-[#1E1B2E]">DGCA Commercial Drone Pilot</span>
                <span className="text-[11px] text-[#6D678A]">Govt. of India · Valid through 2034</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

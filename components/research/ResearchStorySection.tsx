'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function ResearchStorySection() {
  return (
    <section id="research" className="py-24 sm:py-32 border-b border-[#DDD6EC] bg-[#EAE6F4]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#6D28D9] font-semibold block mb-3">
            SCIENTIFIC RIGOR
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-[#1E1B2E] leading-none">
            Science Behind the Systems.
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-[#6D678A] leading-relaxed">
            Where physical process modeling meets satellite observation.
          </p>
        </div>

        {/* 2 Primary Research Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* RESEARCH 01 — DOCTORAL WORK */}
          <div className="rounded-3xl border border-[#DDD6EC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#6D28D9]/40 transition-colors shadow-sm">
            
            {/* Real Doctoral Research Imagery */}
            <div className="relative h-64 sm:h-80 bg-[#1E1B2E] overflow-hidden group">
              <img
                src="/images/PhD_image.png"
                alt="Doctoral Dissertation Research · TNAU"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-[#5B21B6] font-semibold border border-[#DDD6EC] shadow-sm">
                DOCTORAL DISSERTATION · TNAU
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-5 flex-grow flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#6D28D9] font-semibold mb-1">
                  PHD RESEARCH
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B2E]">
                  Climate Change &amp; Groundwater Intelligence
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3D3759] leading-relaxed">
                  Exploring climate-driven groundwater dynamics through hydrological modeling, machine learning, and geospatial analysis.
                </p>

                {/* Methodologies */}
                <div className="mt-6 pt-6 border-t border-[#EAE6F4]">
                  <div className="text-[11px] font-mono uppercase text-[#6D678A] mb-2 font-semibold">
                    Core Methodologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['SWAT–MODFLOW', 'Climate Modeling', 'Spatial AI'].map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#EDE9FE] text-[#5B21B6] border border-[#DDD6EC]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  href="/resume"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#6D28D9] hover:underline"
                >
                  <span>Explore Research &amp; Methodology</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

          {/* RESEARCH 02 — MASTER'S WORK */}
          <div className="rounded-3xl border border-[#DDD6EC] bg-white overflow-hidden flex flex-col justify-between hover:border-[#6D28D9]/40 transition-colors shadow-sm">
            
            {/* Real Master's Research Imagery */}
            <div className="relative h-64 sm:h-80 bg-[#1E1B2E] overflow-hidden group">
              <img
                src="/images/MSc_image.png"
                alt="Master's Investigation Research · TNAU"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-emerald-700 font-semibold border border-[#DDD6EC] shadow-sm">
                MASTER&apos;S INVESTIGATION · TNAU
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-5 flex-grow flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                  MASTER&apos;S RESEARCH
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B2E]">
                  Mapping Agriculture from Space
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3D3759] leading-relaxed">
                  Pioneered high-resolution spatial mapping of tree canopies fusing 3-meter commercial satellite imagery with Object-Based Image Analysis and Random Forest classifiers.
                </p>

                {/* Verified Metrics Callout */}
                <div className="mt-6 pt-6 border-t border-[#EAE6F4]">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2.5 rounded-2xl bg-[#F2F0F7] border border-[#DDD6EC] text-center">
                      <span className="block text-lg sm:text-xl font-mono font-black text-[#6D28D9]">
                        87.3%
                      </span>
                      <span className="text-[10px] font-mono text-[#6D678A] uppercase">Overall Acc</span>
                    </div>

                    <div className="p-2.5 rounded-2xl bg-[#F2F0F7] border border-[#DDD6EC] text-center">
                      <span className="block text-lg sm:text-xl font-mono font-black text-[#6D28D9]">
                        0.70
                      </span>
                      <span className="text-[10px] font-mono text-[#6D678A] uppercase">Kappa Coeff</span>
                    </div>

                    <div className="p-2.5 rounded-2xl bg-[#F2F0F7] border border-[#DDD6EC] text-center">
                      <span className="block text-lg sm:text-xl font-mono font-black text-emerald-700">
                        3m
                      </span>
                      <span className="text-[10px] font-mono text-[#6D678A] uppercase">PlanetScope</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  href="/resume"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#6D28D9] hover:underline"
                >
                  <span>Explore Research &amp; Methodology</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

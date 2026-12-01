'use client';

import React from 'react';
import Link from 'next/link';
import { Award, FileBadge2, ShieldCheck, Globe, BookOpen, ArrowUpRight } from 'lucide-react';
import { allWorkshops } from '@/data/workshops';

export function RecognitionStrip() {
  const recognitions = [
    {
      icon: <Award className="w-4 h-4 text-[#6D28D9]" />,
      title: "Doctor of Philosophy (PhD)",
      ref: "TNAU · Remote Sensing & GIS",
      badge: "Doctorate",
    },
    {
      icon: <FileBadge2 className="w-4 h-4 text-emerald-700" />,
      title: "Registered Software Copyright",
      ref: "SW-17836/2026-CO · Govt. of India",
      badge: "Official IP",
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#6D28D9]" />,
      title: "DGCA Commercial Drone Pilot",
      ref: "Rotorcraft Small · Valid 2034",
      badge: "Commercial License",
    },
    {
      icon: <Globe className="w-4 h-4 text-[#6D28D9]" />,
      title: "Sakura Science Fellow",
      ref: "Hirosaki University & JST, Japan",
      badge: "International",
    },
    {
      icon: <BookOpen className="w-4 h-4 text-[#5B21B6]" />,
      title: "Scholarly Peer Reviewer",
      ref: "IJECC & JSRR Journals",
      badge: "Academic Service",
    },
  ];

  const featuredWorkshops = allWorkshops.filter((w) => w.featured);

  return (
    <section className="py-20 border-b border-[#DDD6EC] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#DDD6EC]">
          <div>
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#6D28D9] font-semibold block mb-1">
              RECOGNITION &amp; INTELLECTUAL PROPERTY
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B2E]">
              Verified Professional Standing.
            </h2>
          </div>
          <Link
            href="/resume"
            className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#6D678A] hover:text-[#5B21B6] mt-3 md:mt-0"
          >
            <span>View Full Academic Trajectory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Minimal 5-Item Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {recognitions.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-[#DDD6EC] bg-[#F2F0F7]/70 flex flex-col justify-between space-y-3 hover:border-[#6D28D9]/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-[#EDE9FE]">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono uppercase text-[#6D678A] px-2 py-0.5 rounded bg-white border border-[#DDD6EC]">
                  {item.badge}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-heading font-bold text-[#1E1B2E] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] font-mono text-[#6D678A] mt-1">
                  {item.ref}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Selected International & National Workshops */}
        <div className="mt-12 pt-10 border-t border-[#DDD6EC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#6D28D9] font-semibold block mb-1">
                WORKSHOPS &amp; BILATERAL TRAININGS
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B2E]">
                International &amp; National Programs.
              </h3>
            </div>
            <Link
              href="/resume#workshops"
              className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#6D28D9] hover:underline"
            >
              <span>All {allWorkshops.length} Workshops &amp; Trainings in CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#DDD6EC] border-y border-[#DDD6EC]">
            {featuredWorkshops.map((ws) => (
              <div
                key={ws.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-[#F2F0F7]/60 transition-colors px-2 rounded-lg"
              >
                <div className="space-y-1 max-w-3xl">
                  <h4 className="text-sm sm:text-base font-heading font-semibold text-[#1E1B2E] leading-snug">
                    {ws.title}
                  </h4>
                  <p className="text-xs text-[#6D678A] leading-relaxed">
                    {ws.organizer}
                  </p>
                </div>

                <div className="flex sm:flex-col sm:items-end items-center justify-between gap-2 shrink-0">
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded border font-semibold ${
                      ws.level === 'International'
                        ? 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6EC]'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {ws.level}
                  </span>
                  <span className="text-[11px] font-mono text-[#6D678A]">
                    {ws.dateOrMeta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

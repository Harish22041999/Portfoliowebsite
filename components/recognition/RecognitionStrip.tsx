'use client';

import React from 'react';
import Link from 'next/link';
import { Award, FileBadge2, ShieldCheck, Globe, BookOpen, ArrowUpRight } from 'lucide-react';
import { allWorkshops } from '@/data/workshops';

export function RecognitionStrip() {
  const recognitions = [
    {
      icon: <Award className="w-4 h-4 text-[#0284C7]" />,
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
      icon: <ShieldCheck className="w-4 h-4 text-[#0284C7]" />,
      title: "DGCA Commercial Drone Pilot",
      ref: "Rotorcraft Small · Valid 2034",
      badge: "Commercial License",
    },
    {
      icon: <Globe className="w-4 h-4 text-[#0284C7]" />,
      title: "Sakura Science Fellow",
      ref: "Hirosaki University & JST, Japan",
      badge: "International",
    },
    {
      icon: <BookOpen className="w-4 h-4 text-[#0369A1]" />,
      title: "Scholarly Peer Reviewer",
      ref: "IJECC & JSRR Journals",
      badge: "Academic Service",
    },
  ];

  const featuredWorkshops = allWorkshops.filter((w) => w.featured);

  return (
    <section className="py-20 border-b border-[#C8DCEB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#C8DCEB]">
          <div>
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#0284C7] font-semibold block mb-1">
              RECOGNITION &amp; INTELLECTUAL PROPERTY
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0B192C]">
              Verified Professional Standing.
            </h2>
          </div>
          <Link
            href="/resume"
            className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#486581] hover:text-[#0369A1] mt-3 md:mt-0"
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
              className="p-4 rounded-2xl border border-[#C8DCEB] bg-[#EFF5FA]/70 flex flex-col justify-between space-y-3 hover:border-[#0284C7]/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-[#E0F2FE]">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono uppercase text-[#486581] px-2 py-0.5 rounded bg-white border border-[#C8DCEB]">
                  {item.badge}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-heading font-bold text-[#0B192C] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] font-mono text-[#486581] mt-1">
                  {item.ref}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Selected International & National Workshops */}
        <div className="mt-12 pt-10 border-t border-[#C8DCEB]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#0284C7] font-semibold block mb-1">
                WORKSHOPS &amp; BILATERAL TRAININGS
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0B192C]">
                International &amp; National Programs.
              </h3>
            </div>
            <Link
              href="/resume#workshops"
              className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#0284C7] hover:underline"
            >
              <span>All {allWorkshops.length} Workshops &amp; Trainings in CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#C8DCEB] border-y border-[#C8DCEB]">
            {featuredWorkshops.map((ws) => (
              <div
                key={ws.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-[#EFF5FA]/60 transition-colors px-2 rounded-lg"
              >
                <div className="space-y-1 max-w-3xl">
                  <h4 className="text-sm sm:text-base font-heading font-semibold text-[#0B192C] leading-snug">
                    {ws.title}
                  </h4>
                  <p className="text-xs text-[#486581] leading-relaxed">
                    {ws.organizer}
                  </p>
                </div>

                <div className="flex sm:flex-col sm:items-end items-center justify-between gap-2 shrink-0">
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded border font-semibold ${
                      ws.level === 'International'
                        ? 'bg-[#E0F2FE] text-[#0369A1] border-[#C8DCEB]'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {ws.level}
                  </span>
                  <span className="text-[11px] font-mono text-[#486581]">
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

'use client';

import React from 'react';
import Link from 'next/link';
import { Award, FileBadge2, ShieldCheck, Globe, BookOpen, ArrowUpRight } from 'lucide-react';
import { allWorkshops } from '@/data/workshops';

export function RecognitionStrip() {
  const recognitions = [
    {
      icon: <Award className="w-4 h-4 text-[#57C7F7]" />,
      title: "Doctor of Philosophy (PhD)",
      ref: "TNAU · Remote Sensing & GIS",
      badge: "Doctorate",
    },
    {
      icon: <FileBadge2 className="w-4 h-4 text-green-400" />,
      title: "Registered Software Copyright",
      ref: "SW-17836/2026-CO · Govt. of India",
      badge: "Official IP",
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#57C7F7]" />,
      title: "DGCA Commercial Drone Pilot",
      ref: "Rotorcraft Small · Valid 2034",
      badge: "Commercial License",
    },
    {
      icon: <Globe className="w-4 h-4 text-[#57C7F7]" />,
      title: "Sakura Science Fellow",
      ref: "Hirosaki University & JST, Japan",
      badge: "International",
    },
    {
      icon: <BookOpen className="w-4 h-4 text-purple-400" />,
      title: "Scholarly Peer Reviewer",
      ref: "IJECC & JSRR Journals",
      badge: "Academic Service",
    },
  ];

  const featuredWorkshops = allWorkshops.filter((w) => w.featured);

  return (
    <section className="py-20 border-b border-[#292D35] bg-[#101217]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-gray-800">
          <div>
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#57C7F7] font-semibold block mb-1">
              RECOGNITION &amp; INTELLECTUAL PROPERTY
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F5F7]">
              Verified Professional Standing.
            </h2>
          </div>
          <Link
            href="/resume"
            className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#86868B] hover:text-[#F5F5F7] mt-3 md:mt-0"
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
              className="p-4 rounded-2xl border border-[#292D35] bg-[#181B22] flex flex-col justify-between space-y-3 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-[#101217]">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono uppercase text-[#86868B] px-2 py-0.5 rounded bg-black/40">
                  {item.badge}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-heading font-bold text-[#F5F5F7] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] font-mono text-[#86868B] mt-1">
                  {item.ref}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Selected International & National Workshops */}
        <div className="mt-12 pt-10 border-t border-gray-800/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#57C7F7] font-semibold block mb-1">
                WORKSHOPS &amp; BILATERAL TRAININGS
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F5F5F7]">
                International &amp; National Programs.
              </h3>
            </div>
            <Link
              href="/resume#workshops"
              className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#57C7F7] hover:underline"
            >
              <span>All {allWorkshops.length} Workshops &amp; Trainings in CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#292D35] border-y border-[#292D35]">
            {featuredWorkshops.map((ws) => (
              <div
                key={ws.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-white/[0.015] transition-colors px-1"
              >
                <div className="space-y-1 max-w-3xl">
                  <h4 className="text-sm sm:text-base font-heading font-semibold text-[#F5F5F7] leading-snug">
                    {ws.title}
                  </h4>
                  <p className="text-xs text-[#86868B] leading-relaxed">
                    {ws.organizer}
                  </p>
                </div>

                <div className="flex sm:flex-col sm:items-end items-center justify-between gap-2 shrink-0">
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded border ${
                      ws.level === 'International'
                        ? 'bg-blue-950/40 text-[#57C7F7] border-blue-900/50'
                        : 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50'
                    }`}
                  >
                    {ws.level}
                  </span>
                  <span className="text-[11px] font-mono text-[#86868B]">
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

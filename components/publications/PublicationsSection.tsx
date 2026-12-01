'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Clock } from 'lucide-react';
import { publishedArticles, submittedManuscripts } from '@/data/publications';

export function PublicationsSection() {
  const [activeTab, setActiveTab] = useState<'published' | 'submitted'>('published');

  return (
    <section id="publications" className="py-24 sm:py-32 border-b border-[#DDD6EC] bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#6D28D9] font-semibold block mb-3">
              SCHOLARLY OUTPUT
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-[#1E1B2E] leading-none">
              Publications.
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-[#6D678A] leading-relaxed">
              Peer-reviewed scientific contributions in remote sensing, hydrology, and spatial AI.
            </p>
          </div>

          {/* Toggle between Published and Manuscripts */}
          <div className="flex items-center space-x-2 p-1 rounded-xl bg-[#F2F0F7] border border-[#DDD6EC] self-start md:self-end">
            <button
              type="button"
              onClick={() => setActiveTab('published')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'published'
                  ? 'bg-white text-[#1E1B2E] shadow-xs font-semibold border border-[#DDD6EC]/60'
                  : 'text-[#6D678A] hover:text-[#1E1B2E]'
              }`}
            >
              Published Articles ({publishedArticles.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('submitted')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'submitted'
                  ? 'bg-white text-[#1E1B2E] shadow-xs font-semibold border border-[#DDD6EC]/60'
                  : 'text-[#6D678A] hover:text-[#1E1B2E]'
              }`}
            >
              Manuscripts ({submittedManuscripts.length})
            </button>
          </div>
        </div>

        {/* ELEGANT HORIZONTAL PUBLICATION ROWS */}
        {activeTab === 'published' ? (
          <div className="divide-y divide-[#DDD6EC] border-y border-[#DDD6EC]">
            {publishedArticles.map((article) => (
              <div
                key={article.id}
                className="py-7 sm:py-8 group transition-colors hover:bg-[#F2F0F7]/60 px-2 rounded-lg"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                  
                  {/* Left: Year & Journal Badge */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start items-center lg:items-start gap-1">
                    <span className="text-xs font-mono font-bold text-[#6D28D9]">
                      {article.year}
                    </span>
                    <span className="text-xs font-heading font-semibold text-[#1E1B2E]">
                      {article.journal}
                      {article.citation ? (
                        <span className="text-[#6D678A] font-normal"> · {article.citation}</span>
                      ) : null}
                    </span>
                    <span className="text-[10px] font-mono text-[#6D678A]">
                      {article.category}
                    </span>
                  </div>

                  {/* Center: Title & Authors */}
                  <div className="lg:col-span-7 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B2E] leading-snug group-hover:text-[#5B21B6] transition-colors">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-xs text-[#6D678A] leading-relaxed">
                      {article.authors}
                    </p>
                    <div className="text-[11px] font-mono text-[#6D678A] pt-0.5">
                      DOI: <span className="text-[#3D3759] font-medium">{article.doi}</span>
                    </div>
                  </div>

                  {/* Right: Subtle "Read Paper" action */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center pt-2 lg:pt-0">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#DDD6EC] bg-[#F2F0F7] text-[#1E1B2E] transition-all group-hover:border-[#6D28D9] group-hover:bg-[#EDE9FE] group-hover:text-[#5B21B6]"
                    >
                      <span>Read Paper</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#6D28D9]" />
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          /* SUBMITTED & WORKING MANUSCRIPTS VIEW */
          <div className="divide-y divide-[#DDD6EC] border-y border-[#DDD6EC]">
            <div className="py-4 px-3 text-xs font-mono text-[#6D678A] flex items-center space-x-2 bg-[#F2F0F7] rounded-t-xl">
              <Clock className="w-3.5 h-3.5 text-[#6D28D9]" />
              <span>Submitted manuscripts under peer review and active first-author research manuscripts:</span>
            </div>

            {submittedManuscripts.map((manuscript) => {
              const isSubmitted = manuscript.status === 'Under Review';
              return (
                <div
                  key={manuscript.id}
                  className="py-7 sm:py-8 group transition-colors hover:bg-[#F2F0F7]/60 px-2"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                    
                    {/* Left: Status & Target Venue */}
                    <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start items-center lg:items-start gap-1">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase font-semibold border ${
                          isSubmitted
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6EC]'
                        }`}
                      >
                        {manuscript.status}
                      </span>
                      <span className="text-xs font-heading font-semibold text-[#1E1B2E] pt-1">
                        {manuscript.journal}
                      </span>
                      <span className="text-[10px] font-mono text-[#6D678A]">
                        {manuscript.category}
                      </span>
                    </div>

                    {/* Center: Title & Authors */}
                    <div className="lg:col-span-7 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-heading font-bold text-[#1E1B2E] leading-snug">
                        {manuscript.title}
                      </h3>
                      <p className="text-xs text-[#6D678A] leading-relaxed">
                        {manuscript.authors}
                      </p>
                      <div
                        className={`text-[11px] font-mono pt-0.5 ${
                          isSubmitted ? 'text-amber-700' : 'text-[#6D28D9]'
                        }`}
                      >
                        {manuscript.statusNote ?? manuscript.doi}
                      </div>
                    </div>

                    {/* Right: Pre-Publication Indicator */}
                    <div className="lg:col-span-2 flex lg:justify-end items-center pt-2 lg:pt-0">
                      <span className="text-xs font-mono text-[#6D678A] px-3 py-1 rounded-full bg-[#F2F0F7] border border-[#DDD6EC]">
                        Pre-Publication
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Utility Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-[#6D678A] font-mono text-xs">
            * All published articles verified with permanent Crossref / DOI identifiers.
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://scholar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 font-medium text-[#1E1B2E] hover:text-[#6D28D9] transition-colors"
            >
              <span>Google Scholar Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <span className="text-[#DDD6EC]">·</span>

            <Link
              href="/resume"
              className="inline-flex items-center space-x-1.5 font-semibold text-[#6D28D9] hover:underline"
            >
              <span>View All Research in CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

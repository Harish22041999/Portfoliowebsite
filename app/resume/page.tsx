'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Printer, Mail, Phone, MapPin } from 'lucide-react';
import { personalData } from '@/data/personal';
import { experienceData } from '@/data/experience';
import { expertiseData } from '@/data/expertise';
import { publicationsData, submittedManuscripts, popularArticles, reviewerJournals } from '@/data/publications';
import { internationalWorkshops, nationalWorkshops } from '@/data/workshops';

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#EFF5FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Print Action Header */}
        <div className="flex items-center justify-between mb-8 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#486581] hover:text-[#0369A1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>

          <button
            onClick={handlePrint}
            type="button"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#0369A1] hover:bg-[#0284C7] text-white transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Formal Document Sheet */}
        <div className="p-8 sm:p-12 rounded-3xl border border-[#C8DCEB] bg-white print:border-none print:p-0 shadow-sm space-y-10">
          
          {/* Header Block */}
          <div className="border-b border-[#C8DCEB] pb-8 space-y-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#0B192C]">
                {personalData.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#0284C7] mt-1">
                {personalData.headline}
              </p>
            </div>

            {/* Contact Metadata */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#486581] font-mono">
              <span className="flex items-center space-x-1.5">
                <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                <a href={`mailto:${personalData.email}`} className="hover:text-[#0369A1] hover:underline">
                  {personalData.email}
                </a>
              </span>
              <span className="flex items-center space-x-1.5">
                <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                <a href={`tel:${personalData.phone.replace(/\s+/g, '')}`} className="hover:text-[#0369A1] hover:underline">
                  {personalData.phone}
                </a>
              </span>
              <span className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{personalData.location}</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#243B53] leading-relaxed pt-2">
              {personalData.heroBiography}
            </p>
          </div>

          {/* Key Credentials & Licensure */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Key Credentials &amp; Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                <strong className="block text-[#0B192C]">PhD in Remote Sensing &amp; GIS</strong>
                <span className="text-[#486581]">Tamil Nadu Agricultural University (TNAU)</span>
              </div>
              <div className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                <strong className="block text-[#0B192C]">DGCA Commercial Drone Pilot (Rotorcraft Small)</strong>
                <span className="text-[#486581]">Govt. of India · Valid through 2034</span>
              </div>
              <div className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                <strong className="block text-[#0B192C]">Registered Software Copyright: SW-17836/2026-CO</strong>
                <span className="text-[#486581]">SWAT Weather Data Generator Platform</span>
              </div>
              <div className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                <strong className="block text-[#0B192C]">Sakura Science Fellow</strong>
                <span className="text-[#486581]">Hirosaki University &amp; JST, Japan (Club ID: 24100386)</span>
              </div>
            </div>
          </section>

          {/* Professional Work Experience */}
          <section className="space-y-6">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B192C]">
                        {exp.role} — <span className="font-medium text-[#0284C7]">{exp.organization}</span>
                      </h3>
                      <span className="text-[#486581]">{exp.location}</span>
                    </div>
                    <span className="font-mono text-[#486581] text-[11px] mt-0.5 sm:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#243B53] leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {exp.contributions.map((c, i) => (
                      <li key={i} className="text-xs text-[#243B53] flex items-start space-x-2">
                        <span className="text-[#0284C7] font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Academic Rigor */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Education
            </h2>
            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between items-baseline font-bold text-sm text-[#0B192C]">
                  <span>Doctor of Philosophy (PhD) in Remote Sensing &amp; GIS</span>
                  <span className="font-mono font-normal text-xs text-[#486581]">Doctoral Degree</span>
                </div>
                <div className="text-[#0284C7] font-medium">
                  Tamil Nadu Agricultural University (TNAU)
                </div>
                <p className="text-xs text-[#243B53]">
                  Dissertation: <em>Assessing Impact of Climate Change on Groundwater Resources and Mapping Potential Recharge Zones using Geospatial Tools.</em> Coupled SWAT-MODFLOW-6, SUFI-2 calibration, and deep learning infiltration.
                </p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E4EEF7]">
                <div className="flex justify-between items-baseline font-bold text-sm text-[#0B192C]">
                  <span>Master of Science (M.Sc.)</span>
                  <span className="font-mono font-normal text-xs text-[#486581]">Master&apos;s Degree</span>
                </div>
                <div className="text-[#0284C7] font-medium">
                  Tamil Nadu Agricultural University (TNAU)
                </div>
                <p className="text-xs text-[#243B53]">
                  Research: <em>Machine Learning &amp; Object-Based Image Analysis for Mango Plantation Mapping.</em> 3m PlanetScope satellite data, Random Forest classifier, 87.3% accuracy, 0.70 Kappa coefficient.
                </p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E4EEF7]">
                <div className="flex justify-between items-baseline font-bold text-sm text-[#0B192C]">
                  <span>Bachelor of Science (B.Sc.)</span>
                  <span className="font-mono font-normal text-xs text-[#486581]">Undergraduate Degree</span>
                </div>
                <div className="text-[#0284C7] font-medium">
                  Tamil Nadu Agricultural University (TNAU)
                </div>
                <p className="text-xs text-[#243B53]">
                  Plant tissue micropropagation, sterile culture protocols, foundational experimental design and agro-ecological science.
                </p>
              </div>
            </div>
          </section>

          {/* Technical Competencies Matrix */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Technical Skill Matrix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {expertiseData.map((domain) => (
                <div key={domain.id} className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                  <strong className="block text-[#0B192C] mb-1">
                    {domain.title}
                  </strong>
                  <div className="flex flex-wrap gap-1">
                    {domain.technologies.slice(0, 6).map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white border border-[#C8DCEB] text-[#243B53]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Publications & Registered IP */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Intellectual Property &amp; Scholarly Record
            </h2>
            <div className="space-y-3 text-xs">
              {publicationsData.map((pub) => (
                <div key={pub.id} className="border-l-2 border-[#0284C7] pl-3 py-0.5 space-y-0.5">
                  <div className="font-bold text-[#0B192C]">{pub.title}</div>
                  <div className="text-[11px] text-[#0284C7] font-medium">{pub.venueOrIssuer} · {pub.yearOrRef}</div>
                  <p className="text-[11px] text-[#486581]">{pub.description}</p>
                </div>
              ))}
            </div>

            {/* Submitted & Working Manuscripts */}
            <div className="pt-3 space-y-2 text-xs">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#486581] font-semibold">
                Submitted &amp; First-Author Manuscripts
              </h3>
              <ul className="space-y-1.5">
                {submittedManuscripts.map((ms) => (
                  <li key={ms.id} className="border-l-2 border-[#C8DCEB] pl-3 py-0.5">
                    <span className="font-semibold text-[#0B192C]">{ms.title}</span>
                    <span className="block text-[11px] text-[#486581] font-mono">
                      {ms.statusNote ?? ms.journal}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Articles */}
            <div className="pt-3 space-y-2 text-xs">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#486581] font-semibold">
                Popular Articles (E-Magazines)
              </h3>
              <ul className="space-y-1">
                {popularArticles.map((art) => (
                  <li key={art.id} className="flex items-start space-x-2 text-[#243B53]">
                    <span className="text-[#0284C7] font-bold">•</span>
                    <span>
                      <strong className="text-[#0B192C]">{art.title}</strong> — {art.publication}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Workshops & Trainings */}
          <section id="workshops" className="space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Workshops &amp; Trainings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#0284C7] font-semibold">
                  International Level
                </h3>
                <ul className="space-y-2.5">
                  {internationalWorkshops.map((ws) => (
                    <li key={ws.id} className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                      <div className="font-semibold text-[#0B192C]">{ws.title}</div>
                      <div className="text-[11px] text-[#486581] mt-0.5">{ws.organizer}</div>
                      <div className="text-[10px] font-mono text-[#0284C7] font-medium mt-1">{ws.dateOrMeta}</div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                  National Level
                </h3>
                <ul className="space-y-2.5">
                  {nationalWorkshops.map((ws) => (
                    <li key={ws.id} className="p-3 rounded-xl border border-[#C8DCEB] bg-[#EFF5FA]/70">
                      <div className="font-semibold text-[#0B192C]">{ws.title}</div>
                      <div className="text-[11px] text-[#486581] mt-0.5">{ws.organizer}</div>
                      <div className="text-[10px] font-mono text-emerald-700 font-medium mt-1">{ws.dateOrMeta}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Honors & Leadership */}
          <section className="space-y-3 pt-2">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#0284C7] font-bold">
              Leadership &amp; Distinctions
            </h2>
            <ul className="space-y-1.5 text-xs text-[#243B53]">
              <li className="flex items-center space-x-2">
                <span className="text-[#0284C7] font-bold">•</span>
                <span><strong className="text-[#0B192C]">Student Secretary:</strong> 10th Agricultural Students Graduate Conference (ASGC 2025).</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-[#0284C7] font-bold">•</span>
                <span><strong className="text-[#0B192C]">Shooting Gold Medalist:</strong> State-level marksmanship competition.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-[#0284C7] font-bold">•</span>
                <span><strong className="text-[#0B192C]">National Cadet Corps (NCC):</strong> &apos;B&apos; and &apos;C&apos; Certificate Holder, Ministry of Defence.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-[#0284C7] font-bold">•</span>
                <span><strong className="text-[#0B192C]">Peer Reviewer:</strong> {reviewerJournals.join('; ')}.</span>
              </li>
            </ul>
          </section>

        </div>

      </div>
    </div>
  );
}

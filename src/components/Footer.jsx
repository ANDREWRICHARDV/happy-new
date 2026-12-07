import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/clinicalData';

export default function Footer({ onNavigate, onOpenIntake }) {
  return (
    <footer className="relative z-10 w-full bg-[#002016] text-white border-t border-[#fed488]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="pb-14 mb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#fed488] font-medium block">
              Healthy &amp; Happy Life Sciences
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-white leading-[1.12]">
              Longevity grounded in clinical measurement,{' '}
              <span className="italic text-[#fed488]">delivered with quiet discretion.</span>
            </h2>
          </div>

          {onOpenIntake && (
            <button
              type="button"
              onClick={onOpenIntake}
              className="self-start lg:self-end inline-flex items-center gap-3 px-7 py-3.5 border border-[#fed488] text-[#fed488] hover:bg-[#fed488] hover:text-[#002016] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Request Cohort Dossier</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="inline-block bg-white px-3 py-1.5 cursor-pointer"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="Healthy & Happy Life Sciences"
                className="h-8 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-[#b0f0d6]/75 max-w-sm leading-relaxed font-light">
              Active 4°C cellular diagnostic telemetry, custom pharmaceutical botanical compounding,
              and single-patient travertine infusion chambers in Chennai.
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#fed488]/85">
              NABL Tier-1 · CDSCO GMP · ICMR Clinical Governance
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3 items-start">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#fed488] font-semibold mb-1">
              Disciplines
            </span>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="text-xs text-[#b0f0d6]/85 hover:text-white transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('longevity')}
              className="text-xs text-[#b0f0d6]/85 hover:text-white transition-colors cursor-pointer"
            >
              Precision Longevity
            </button>
            <button
              type="button"
              onClick={() => onNavigate('spatial')}
              className="text-xs text-[#b0f0d6]/85 hover:text-white transition-colors cursor-pointer"
            >
              Spatial Architecture
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sanctuary')}
              className="text-xs text-[#b0f0d6]/85 hover:text-white transition-colors cursor-pointer"
            >
              Sanctuary
            </button>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#fed488] font-semibold block mb-1">
              Flagship Sanctuary
            </span>
            <p className="text-xs text-[#b0f0d6]/85 leading-relaxed font-light">
              Boat Club Road, R.A. Puram
              <br />
              Chennai, Tamil Nadu 600028
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#fed488]/80 pt-1">
              By Prior Clinical Appointment Only
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#b0f0d6]/55">
          <p>© 2024–2026 Healthy &amp; Happy Life Sciences Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>13°01&apos;34.2&quot;N 80°15&apos;11.0&quot;E</span>
            <span>Discretion &amp; Privacy Charter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

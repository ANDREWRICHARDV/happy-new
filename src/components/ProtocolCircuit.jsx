import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLINICIANS, PROTOCOL_DAYS } from '../data/clinicalData';

const ROMAN = ['I', 'II', 'III'];

export default function ProtocolCircuit({ onBookVisit }) {
  return (
    <section
      id="protocol"
      className="relative z-10 w-full bg-[#002218] text-white py-24 lg:py-28 px-6 lg:px-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#fed488] font-medium block mb-2.5">
              The 72-Hour Continuous Loop
            </span>
            <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-white">
              The 3-Day Reset Protocol
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="text-left md:text-right">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#b0f0d6]/70 block">
                Complete Cycle · All-Inclusive
              </span>
              <span className="font-serif-luxury text-3xl text-[#fed488]">₹14,999</span>
            </div>
            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#fed488] text-[#fed488] hover:bg-[#fed488] hover:text-[#002218] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
            >
              <span>Initiate Protocol</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3 Architectural Dossier Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {PROTOCOL_DAYS.map((step, idx) => (
            <div
              key={step.day}
              className="border-t border-[#fed488]/40 pt-7 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif-luxury text-4xl text-[#fed488] font-light">
                    {ROMAN[idx]}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#b0f0d6]/75">
                    {step.day} · {step.tag}
                  </span>
                </div>

                <h3 className="font-serif-luxury text-2xl text-white font-normal">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#b0f0d6]/80 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b0f0d6]/70">
                <span>{step.metaLeft}</span>
                <span className="text-[#fed488] uppercase tracking-wider font-medium">
                  {step.metaRight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Clinician Citations */}
        <div className="pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {CLINICIANS.map((doc) => (
            <div key={doc.name} className="space-y-4">
              <blockquote className="font-serif-luxury italic text-xl lg:text-2xl text-white/90 font-light leading-relaxed">
                {doc.quote}
              </blockquote>
              <div className="flex items-center gap-3 pt-1">
                <span className="w-6 h-px bg-[#fed488]/60" aria-hidden="true" />
                <div className="text-xs text-[#b0f0d6]">
                  <span className="font-medium text-white block tracking-wide">{doc.name}</span>
                  <span className="opacity-75 tracking-[0.16em] text-[10px] uppercase">
                    {doc.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTIFACTS } from '../data/clinicalData';
import BiomarkerRadar from '../components/BiomarkerRadar';
import FormulationComposer from '../components/FormulationComposer';
import Reveal from '../components/Reveal';

const FILTERS = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'formulations', label: 'Formulations' },
  { id: 'sanctuary', label: 'Sanctuary' },
];

export default function LongevityView({ onBookVisit, onInspectArtifact }) {
  const [filter, setFilter] = useState('all');

  const visibleArtifacts =
    filter === 'all' ? ARTIFACTS : ARTIFACTS.filter((a) => a.category === filter);

  return (
    <div className="relative bg-[#faf2ee]">
      {/* 1. LIGHT TRAVERTINE SWISS LAB DOSSIER HERO */}
      <section className="w-full py-20 lg:py-28 px-6 lg:px-12 bg-[#faf2ee] border-b border-[#003527]/12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block">
              Chapter II · Clinical Assay &amp; Compounding Lab
            </span>
            <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl font-light text-[#003527] tracking-[-0.02em] leading-[1.04]">
              Clinical Telemetry,{' '}
              <span className="italic text-[#775a00] block">Calibrated to Molecule.</span>
            </h1>
            <p className="text-sm text-[#404944] font-light max-w-xl leading-relaxed">
              Every oral formulation is compounded exclusively after Day 1 serum markers return from
              our NABL Tier-1 cold-chain partners—never from generic templates.
            </p>
          </div>

          <div className="lg:col-span-4 border border-[#003527]/15 bg-white p-6 space-y-4 shadow-sm">
            <div className="flex justify-between text-xs border-b border-[#003527]/10 pb-2.5">
              <span className="text-[#404944]">Assay Turnaround</span>
              <span className="font-semibold text-[#003527] tabular-nums">24 Hours</span>
            </div>
            <div className="flex justify-between text-xs border-b border-[#003527]/10 pb-2.5">
              <span className="text-[#404944]">Transport Temp</span>
              <span className="font-semibold text-[#003527] tabular-nums">4.0°C Active Cryo</span>
            </div>
            <div className="flex justify-between text-xs pb-1">
              <span className="text-[#404944]">Synthetic Excipients</span>
              <span className="font-semibold text-[#775a00] tabular-nums">0.00%</span>
            </div>
            <button
              type="button"
              onClick={onBookVisit}
              className="w-full py-3.5 bg-[#003527] hover:bg-[#064e3b] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Order Baseline Telemetry · ₹4,999
            </button>
          </div>
        </div>
      </section>

      <BiomarkerRadar onBookVisit={onBookVisit} />
      <FormulationComposer onBookVisit={onBookVisit} />

      {/* 4. FILTERABLE CLINICAL ARTIFACTS ARCHIVE */}
      <section id="artifacts" className="relative z-10 w-full py-24 lg:py-28 px-6 lg:px-12 bg-[#faf2ee]">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#003527]/15 pb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block mb-2">
                  Laboratory Hardware &amp; Formulations
                </span>
                <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
                  Clinical Artifact Index
                </h2>
              </div>

              <div className="inline-flex flex-wrap border border-[#003527]/20 bg-white">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      filter === f.id
                        ? 'bg-[#003527] text-white font-semibold'
                        : 'text-[#404944] hover:text-[#003527]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {visibleArtifacts.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <div className="group flex flex-col gap-5">
                  <button
                    type="button"
                    onClick={() => onInspectArtifact(item, false)}
                    className="archival-frame cursor-pointer text-left block w-full"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-white">
                      <img
                        src={item.altImage}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#775a00] font-semibold block">
                      {item.badge}
                    </span>
                    <h3 className="font-serif-luxury text-2xl text-[#003527]">{item.title}</h3>
                    <p className="text-xs text-[#404944] font-light leading-relaxed">
                      {item.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onInspectArtifact(item, false)}
                      className="pt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#003527] hover:text-[#775a00] font-semibold cursor-pointer"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

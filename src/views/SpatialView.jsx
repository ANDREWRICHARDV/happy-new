import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTIFACTS } from '../data/clinicalData';
import ContinuousDNA from '../components/ContinuousDNA';
import SpectrumExplorer from '../components/SpectrumExplorer';
import Reveal from '../components/Reveal';

const DNA_MODES = [
  {
    id: 'baseline',
    label: 'Baseline Helix',
    desc: 'Equilibrium epigenetic topology synchronized with fasting cellular telemetry.',
  },
  {
    id: 'redox',
    label: 'NAD+ Redox Pulse',
    desc: 'Intracellular sirtuin co-factor resonance and mitochondrial electron flow.',
  },
  {
    id: 'circadian',
    label: '660nm Circadian',
    desc: 'Warm red-amber photobiomodulation tone aligned with parasympathetic recovery.',
  },
];

export default function SpatialView({ onBookVisit, onInspectArtifact }) {
  const [dnaMode, setDnaMode] = useState('redox');
  const activeModeObj = DNA_MODES.find((m) => m.id === dnaMode) || DNA_MODES[0];

  return (
    <div className="relative bg-[#fff8f5]">
      {/* 1. DEDICATED 3D MOLECULAR DNA OBSERVATORY */}
      <section className="relative w-full min-h-[calc(100vh-80px)] bg-[#001e15] text-white overflow-hidden py-16 px-6 lg:px-12 flex items-center border-b border-[#fed488]/20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8 relative z-20">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#fed488] font-medium block">
                Chapter III · Spatial DNA &amp; Biophysics Lab
              </span>
              <h1 className="font-serif-luxury text-5xl sm:text-6xl font-light text-white tracking-[-0.02em] leading-[1.06]">
                Cellular{' '}
                <span className="italic text-[#fed488]">Precision.</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#b0f0d6]/80 font-light leading-relaxed">
                {activeModeObj.desc}
              </p>
            </div>

            <div className="border-y border-white/15 divide-y divide-white/10">
              {DNA_MODES.map((m, idx) => {
                const selected = m.id === dnaMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDnaMode(m.id)}
                    className={`w-full py-3.5 px-2 text-left flex items-center justify-between transition-colors cursor-pointer ${
                      selected ? 'text-[#fed488]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <span className="text-xs uppercase tracking-[0.2em] font-medium">
                      0{idx + 1} · {m.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest">
                      {selected ? 'Active' : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#fed488] hover:bg-[#ffdf98] text-[#001e15] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors cursor-pointer"
              >
                <span>Reserve 3-Day Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#b0f0d6]/65">
                Drag Helix to Orbit
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 archival-frame-dark">
            <div className="relative h-[440px] sm:h-[560px] bg-[#00140d]">
              <ContinuousDNA
                activeView="spatial"
                variant="stage"
                dnaMode={dnaMode}
                className="w-full h-full cursor-grab active:cursor-grabbing"
              />
            </div>
          </div>
        </div>
      </section>

      <SpectrumExplorer />

      {/* 3. ARCHITECTURAL SCHEMATIC ARCHIVE */}
      <section id="spatial-artifacts" className="relative z-10 w-full py-24 lg:py-28 px-6 lg:px-12 bg-[#faf2ee]">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/15 pb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block mb-2">
                  Technical Schematics
                </span>
                <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
                  Engineering Cutaways
                </h2>
              </div>
              <p className="text-xs text-[#404944] font-light max-w-xs">
                Cryo-telemetry cutaways, molecular formulation lattices, and acoustic chamber
                sections.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ARTIFACTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <div className="group flex flex-col gap-5">
                  <button
                    type="button"
                    onClick={() => onInspectArtifact(item, true)}
                    className="archival-frame cursor-pointer text-left block w-full"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#002016]">
                      <img
                        src={item.graphic}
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
                      onClick={() => onInspectArtifact(item, true)}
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

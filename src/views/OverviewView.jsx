import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTIFACTS, PILLARS } from '../data/clinicalData';
import ContinuousDNA from '../components/ContinuousDNA';
import ProtocolCircuit from '../components/ProtocolCircuit';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';

const ROMAN = ['I', 'II', 'III'];

export default function OverviewView({ onNavigate, onBookVisit, onInspectArtifact }) {
  return (
    <div className="relative bg-[#fff8f5]">
      {/* 1. MONUMENTAL EDITORIAL HERO WITH SCULPTURAL 3D DNA HELIX */}
      <section className="relative w-full min-h-[calc(100vh-116px)] bg-[#002016] text-white overflow-hidden flex items-center py-16 lg:py-24 px-6 lg:px-12">
        {/* Fine Architectural Corner Frame Accents */}
        <div className="hidden lg:block absolute top-8 left-8 w-8 h-8 border-t border-l border-[#fed488]/35 pointer-events-none z-20" />
        <div className="hidden lg:block absolute top-8 right-8 w-8 h-8 border-t border-r border-[#fed488]/35 pointer-events-none z-20" />
        <div className="hidden lg:block absolute bottom-8 left-8 w-8 h-8 border-b border-l border-[#fed488]/35 pointer-events-none z-20" />
        <div className="hidden lg:block absolute bottom-8 right-8 w-8 h-8 border-b border-r border-[#fed488]/35 pointer-events-none z-20" />

        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] z-10 pointer-events-auto">
          <ContinuousDNA
            activeView="overview"
            variant="stage"
            dnaMode="baseline"
            className="w-full h-full cursor-grab active:cursor-grabbing opacity-40 sm:opacity-65 lg:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#002016] via-[#002016]/80 to-[#002016]/35 lg:via-[#002016]/30 lg:to-transparent pointer-events-none" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#fed488] font-medium">
              <span className="w-8 h-px bg-[#fed488]" aria-hidden="true" />
              <span>Healthy &amp; Happy Life Sciences · Chennai</span>
            </div>

            <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-[-0.025em] leading-[1.05]">
              Longevity, Distilled{' '}
              <span className="italic text-[#fed488] block mt-1">to Biological Truth.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#b0f0d6]/80 font-light max-w-lg leading-relaxed">
              We bind active 4°C doorstep blood telemetry directly to custom botanical pharmacology
              and acoustic travertine IV restoration at Boat Club Road—completed within 72 hours.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#fed488] hover:bg-[#ffdf98] text-[#002016] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors cursor-pointer"
              >
                <span>Initiate 3-Day Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sanctuary')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/25 hover:border-[#fed488] text-white hover:text-[#fed488] text-[11px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
              >
                <span>Explore The Sanctuary</span>
              </button>
            </div>

            <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg text-xs">
              <div>
                <span className="font-serif-luxury text-2xl sm:text-3xl text-white block tabular-nums">
                  35 Markers
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#b0f0d6]/65">
                  NABL Tier-1 Assay
                </span>
              </div>
              <div>
                <span className="font-serif-luxury text-2xl sm:text-3xl text-[#fed488] block tabular-nums">
                  72 Hours
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#b0f0d6]/65">
                  Serum to Sachet
                </span>
              </div>
              <div>
                <span className="font-serif-luxury text-2xl sm:text-3xl text-white block tabular-nums">
                  &lt;28 dB
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#b0f0d6]/65">
                  Boat Club Suites
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET INSTITUTIONAL CREDENTIALS RIBBON */}
      <div className="w-full bg-[#001710] border-y border-[#fed488]/20 py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-[#b0f0d6]/75">
          <span>NABL Tier-1 Reference Labs</span>
          <span className="hidden sm:inline text-[#fed488]/50">·</span>
          <span>4.0°C Active Cryo Dispatch</span>
          <span className="hidden md:inline text-[#fed488]/50">·</span>
          <span className="hidden md:inline">CDSCO GMP Botanical Compounding</span>
          <span className="hidden lg:inline text-[#fed488]/50">·</span>
          <span className="hidden lg:inline text-[#fed488]">Strictly 4 Suites Per Rotation</span>
        </div>
      </div>

      {/* 2. EDITORIAL CHAPTER BANDS: THE THREE DISCIPLINES */}
      <section className="relative z-10 w-full py-24 lg:py-32 px-6 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#003527]/15">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block mb-2.5">
                  Three Disciplines
                </span>
                <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527] tracking-[-0.02em]">
                  Quantify · Formulate · Restore
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#404944] font-light max-w-sm leading-relaxed">
                Every regimen is an unbroken clinical loop across diagnostic measurement,
                pharmaceutical compounding, and restorative architecture.
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-[#003527]/15">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={idx * 70}>
                <article className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="archival-frame group">
                      <div className="aspect-[4/3] overflow-hidden bg-[#faf2ee]">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-baseline justify-between border-b border-[#003527]/10 pb-3.5">
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif-luxury text-3xl text-[#775a00] font-light">
                          {ROMAN[idx]}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[#404944] font-semibold">
                          {pillar.code}
                        </span>
                      </div>
                      <span className="font-serif-luxury text-2xl sm:text-3xl text-[#003527] tabular-nums">
                        {pillar.price}{' '}
                        {pillar.priceUnit === '/ mo' && (
                          <span className="text-xs font-sans text-[#404944]">/ mo</span>
                        )}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527] tracking-[-0.015em]">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-[#404944] font-light leading-relaxed max-w-xl">
                      {pillar.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      {pillar.bullets.map((b) => (
                        <li
                          key={b}
                          className="text-xs text-[#1e1b19] font-light leading-relaxed border-l border-[#775a00]/45 pl-3"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onNavigate(pillar.targetView)}
                        className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#003527] hover:bg-[#064e3b] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                      >
                        <span>{pillar.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={onBookVisit}
                        className="text-[11px] uppercase tracking-[0.22em] text-[#003527] hover:text-[#775a00] underline underline-offset-4 font-medium cursor-pointer"
                      >
                        Reserve Slot
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE 72-HOUR PROTOCOL */}
      <ProtocolCircuit onBookVisit={onBookVisit} />

      {/* 4. PHYSICAL ARTIFACTS TRIPTYCH */}
      <section className="relative z-10 w-full py-24 lg:py-32 px-6 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/12 pb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block mb-2.5">
                  Tangible Science
                </span>
                <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527] tracking-[-0.02em]">
                  The Physical Artifacts
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('longevity')}
                className="self-start md:self-end text-[11px] uppercase tracking-[0.2em] text-[#003527] hover:text-[#775a00] underline underline-offset-4 font-medium cursor-pointer"
              >
                Inspect Lab Specifications
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ARTIFACTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 90}>
                <div className="group flex flex-col gap-5">
                  <button
                    type="button"
                    onClick={() => onInspectArtifact(item, false)}
                    className="archival-frame cursor-pointer text-left block w-full"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#faf2ee]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#775a00] font-semibold block">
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

      <FaqSection />
    </div>
  );
}

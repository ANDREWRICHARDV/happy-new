import React from 'react';
import { ArrowRight } from 'lucide-react';
import SanctuaryExplorer from '../components/SanctuaryExplorer';
import Reveal from '../components/Reveal';

const SUITES = [
  {
    code: 'SUITE 01',
    name: 'Courtyard Travertine Pod',
    acoustics: '<26 dB',
    light: '660nm Morning Circadian',
    img: '/assets/p3-sanctuary-spatial.jpg',
    window: '08:00 AM · Available',
  },
  {
    code: 'SUITE 02',
    name: 'Fluted Oak IV Chamber',
    acoustics: '<28 dB',
    light: '850nm Mitochondrial Panel',
    img: '/assets/p2-artifact-suite.jpg',
    window: '10:30 AM · Available',
  },
  {
    code: 'SUITE 03',
    name: 'Palm Atrium Private Suite',
    acoustics: '<27 dB',
    light: 'Dual Red + NIR Spectrum',
    img: '/assets/p2-sanctuary-haven.jpg',
    window: '02:00 PM · Limited',
  },
  {
    code: 'SUITE 04',
    name: 'Quiet Alcove Sanctuary',
    acoustics: '<25 dB',
    light: '432Hz Acoustic Shield',
    img: '/assets/travertine-suite.jpg',
    window: '04:30 PM · Available',
  },
];

export default function SanctuaryView({ onBookVisit }) {
  return (
    <div className="relative bg-[#fff8f5]">
      <SanctuaryExplorer
        imageSrc="/assets/sanctuary-atrium.jpg"
        headline="A Temple of Quiet Restitution."
        onBookVisit={onBookVisit}
      />

      {/* 2. EDITORIAL CONTRAST MANIFESTO: HEALTHY & HAPPY */}
      <section className="relative z-10 w-full bg-[#faf2ee] py-20 lg:py-28 px-6 lg:px-12 border-b border-[#003527]/12">
        <Reveal>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 border border-[#003527]/15 shadow-lg">
            <div className="bg-[#002218] text-white p-10 lg:p-14 flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#fed488] font-medium block">
                  Vertical I &amp; II · Healthier Today
                </span>
                <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-white leading-[1.1]">
                  HEALTHY.{' '}
                  <span className="italic text-[#b0f0d6] block">Quiet Biological Precision.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#b0f0d6]/80 font-light leading-relaxed max-w-md">
                  Doorstep 4°C cryo-phlebotomy mapping 35+ benchmarks bound directly to
                  zero-synthetic daily compounded bioactives.
                </p>
              </div>

              <div className="pt-6 border-t border-white/15 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-white/55 block">
                    Doorstep Draw
                  </span>
                  <span className="font-serif-luxury text-3xl text-white tabular-nums">₹4,999</span>
                </div>
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#fed488] hover:bg-[#ffdf98] text-[#002218] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
                >
                  <span>Book Phlebotomy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#fff8f5] text-[#003527] p-10 lg:p-14 flex flex-col justify-between gap-10 border-t lg:border-t-0 lg:border-l border-[#003527]/15">
              <div className="space-y-5">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#775a00] font-medium block">
                  Vertical III · Happier Tomorrows
                </span>
                <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#003527] leading-[1.1]">
                  HAPPY.{' '}
                  <span className="italic text-[#775a00] block">Restorative Sanctuary.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#404944] font-light leading-relaxed max-w-md">
                  Single-occupancy Boat Club Road sanctuary. Travertine chambers, acoustic sound
                  shielding (&lt;28 dB), and NAD+ IV restoration.
                </p>
              </div>

              <div className="pt-6 border-t border-[#003527]/12 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#404944]/70 block">
                    Private Suite
                  </span>
                  <span className="font-serif-luxury text-3xl text-[#003527] tabular-nums">
                    ₹8,500
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#003527] hover:bg-[#064e3b] text-white text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
                >
                  <span>Reserve Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. FOUR PRIVATE SUITES GALLERY */}
      <section className="w-full py-24 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/12 pb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#775a00] font-semibold block mb-2">
                  Single-Patient Exclusivity
                </span>
                <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
                  The Four Travertine Suites
                </h2>
              </div>
              <p className="text-xs text-[#404944] font-light max-w-xs">
                Strictly limited to four private arrivals per circadian rotation on Boat Club Road.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {SUITES.map((s, idx) => (
              <Reveal key={s.code} delay={idx * 70}>
                <div className="group archival-frame bg-[#fff8f5] flex flex-col justify-between">
                  <div className="aspect-[16/10] overflow-hidden bg-[#faf2ee]">
                    <img
                      src={s.img}
                      alt={s.name}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em]">
                      <span className="text-[#775a00] font-semibold">{s.code}</span>
                      <span className="text-[#003527] font-medium">{s.window}</span>
                    </div>
                    <h3 className="font-serif-luxury text-3xl text-[#003527]">{s.name}</h3>
                    <div className="flex items-center justify-between pt-3 border-t border-[#003527]/10 text-xs text-[#404944]">
                      <span>
                        {s.acoustics} · {s.light}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookVisit(`Inquiry for ${s.code} — ${s.name} (${s.window})`)}
                        className="text-[#003527] hover:text-[#775a00] font-semibold uppercase tracking-widest text-[11px] cursor-pointer"
                      >
                        Reserve →
                      </button>
                    </div>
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

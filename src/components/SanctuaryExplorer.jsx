import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SANCTUARY_HOTSPOTS } from '../data/clinicalData';

export default function SanctuaryExplorer({
  imageSrc = '/assets/sanctuary-atrium.jpg',
  headline = 'A Haven of Quiet Biology.',
  onBookVisit,
}) {
  const [mode, setMode] = useState('perspective');
  const [activeSpot, setActiveSpot] = useState('01');
  const activeZone = SANCTUARY_HOTSPOTS.find((s) => s.id === activeSpot) || SANCTUARY_HOTSPOTS[0];

  return (
    <section
      id="sanctuary"
      className="relative z-10 w-full py-24 lg:py-28 px-6 lg:px-12 bg-[#fff8f5] border-y border-[#003527]/10"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#003527]/12 pb-7">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#775a00] font-semibold block mb-2">
              Flagship Sanctuary · Boat Club Road, Chennai
            </span>
            <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
              {headline}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex border border-[#003527]/20 bg-white">
              <button
                type="button"
                onClick={() => setMode('perspective')}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  mode === 'perspective'
                    ? 'bg-[#003527] text-white font-semibold'
                    : 'text-[#404944] hover:text-[#003527]'
                }`}
              >
                Perspective
              </button>
              <button
                type="button"
                onClick={() => setMode('floorplan')}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  mode === 'floorplan'
                    ? 'bg-[#003527] text-white font-semibold'
                    : 'text-[#404944] hover:text-[#003527]'
                }`}
              >
                Architectural Plan
              </button>
            </div>

            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#003527] text-[#003527] hover:bg-[#003527] hover:text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              <span>Private Walkthrough</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {mode === 'perspective' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#003527]/15 bg-[#002218] overflow-hidden">
            {/* Clean Architectural Photograph — zero overflow at any breakpoint */}
            <div className="lg:col-span-8 min-w-0 relative aspect-[16/10] lg:aspect-auto lg:h-[540px] overflow-hidden">
              <img
                src={imageSrc}
                alt="The Boat Club Road Sanctuary, Chennai"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

              {SANCTUARY_HOTSPOTS.map((spot) => {
                const isSelected = activeSpot === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    style={{ left: spot.x, top: spot.y }}
                    onClick={() => setActiveSpot(spot.id)}
                    aria-label={spot.title}
                    className={`hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 items-center justify-center w-9 h-9 rounded-full border text-xs font-serif-luxury transition-transform hover:scale-110 cursor-pointer ${
                      isSelected
                        ? 'bg-[#fed488] text-[#002218] border-[#fed488] font-bold shadow-lg'
                        : 'bg-[#002218]/80 text-white border-white/40 backdrop-blur-sm'
                    }`}
                  >
                    {spot.id}
                  </button>
                );
              })}
            </div>

            {/* Dedicated Editorial Zone Panel (Right on Desktop, Cleanly Below Image on Mobile) */}
            <div className="lg:col-span-4 min-w-0 relative z-10 bg-[#002218] p-6 sm:p-8 text-white flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#fed488] font-mono block mb-2">
                    13°01&apos;34.2&quot;N 80°15&apos;11.0&quot;E
                  </span>
                  <p className="text-xs sm:text-sm text-[#b0f0d6]/85 font-light leading-relaxed">
                    Honed porous travertine chambers, circadian palm courtyards, and single-occupancy
                    infusion suites strictly limited to four guests per rotation.
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5 space-y-2.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/60 block">
                    Spatial Coordinates
                  </span>
                  {SANCTUARY_HOTSPOTS.map((spot) => {
                    const active = spot.id === activeSpot;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveSpot(spot.id)}
                        className={`w-full text-left py-2.5 px-3 border-l-2 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#fed488] bg-white/[0.06] text-white'
                            : 'border-white/15 text-[#b0f0d6]/70 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-medium">
                          <span className="font-serif-luxury text-[#fed488] mr-2">{spot.id}</span>
                          {spot.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-white/[0.04] border border-white/10 space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#fed488] font-semibold block">
                  Zone {activeZone.id} · {activeZone.title}
                </span>
                <p className="text-xs text-white/80 font-light leading-relaxed">
                  {activeZone.desc}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Clean Architectural SVG Blueprint */
          <div className="border border-[#003527]/15 bg-[#001d15] text-white p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#fed488] font-semibold">
                  Level 01 · Spatial Flow Plan
                </span>
                <h3 className="font-serif-luxury text-2xl text-white mt-0.5">
                  Acoustic &amp; Circadian Architecture
                </h3>
              </div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#b0f0d6]/80">
                3,400 SQ. FT. · &lt;28 dB Attenuation
              </span>
            </div>

            <div className="border border-white/10 bg-[#00140e] p-4">
              <svg viewBox="0 0 900 320" className="w-full h-auto">
                <g stroke="#95d3ba" strokeOpacity="0.08" strokeWidth="1">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="320" />
                  ))}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 50} x2="900" y2={i * 50} />
                  ))}
                </g>

                <rect
                  x="40"
                  y="35"
                  width="240"
                  height="250"
                  fill="#0b513d"
                  fillOpacity="0.18"
                  stroke="#95d3ba"
                  strokeOpacity="0.4"
                />
                <circle cx="160" cy="160" r="56" stroke="#fed488" strokeOpacity="0.35" strokeDasharray="3 4" fill="none" />
                <text x="160" y="155" textAnchor="middle" fill="#fed488" fontSize="11" letterSpacing="2">
                  ZONE A · PALM ATRIUM
                </text>
                <text x="160" y="174" textAnchor="middle" fill="#b0f0d6" fontSize="9">
                  Circadian Daylight Alignment
                </text>

                <line x1="280" y1="160" x2="345" y2="160" stroke="#fed488" strokeWidth="1.5" strokeDasharray="4 4" />

                <rect
                  x="345"
                  y="35"
                  width="300"
                  height="250"
                  fill="#003527"
                  fillOpacity="0.45"
                  stroke="#fed488"
                  strokeOpacity="0.45"
                />
                {[
                  [365, 55],
                  [505, 55],
                  [365, 170],
                  [505, 170],
                ].map(([sx, sy], i) => (
                  <g key={i}>
                    <rect
                      x={sx}
                      y={sy}
                      width="120"
                      height="95"
                      fill="#061d16"
                      stroke="#fed488"
                      strokeOpacity="0.3"
                    />
                    <text x={sx + 60} y={sy + 44} textAnchor="middle" fill="#ffffff" fontSize="10" letterSpacing="1.5">
                      SUITE 0{i + 1}
                    </text>
                    <text x={sx + 60} y={sy + 64} textAnchor="middle" fill="#95d3ba" fontSize="8">
                      &lt;28 dB · 660nm
                    </text>
                  </g>
                ))}

                <line x1="645" y1="160" x2="700" y2="160" stroke="#fed488" strokeWidth="1.5" strokeDasharray="4 4" />

                <rect
                  x="700"
                  y="35"
                  width="160"
                  height="250"
                  fill="#0b513d"
                  fillOpacity="0.22"
                  stroke="#95d3ba"
                  strokeOpacity="0.4"
                />
                <text x="780" y="150" textAnchor="middle" fill="#fed488" fontSize="11" letterSpacing="2">
                  ZONE C
                </text>
                <text x="780" y="168" textAnchor="middle" fill="#ffffff" fontSize="10">
                  4°C Cryo Vault
                </text>
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

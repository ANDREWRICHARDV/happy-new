import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const FALLBACK_PANELS = [
  {
    id: 'apob',
    name: 'ApoB Particle Count',
    axis: 'Lipid & Vascular',
    unit: 'mg/dL',
    baseline: 96,
    optimal: 62,
    score: 94,
    notes: 'Direct atherogenic lipoprotein burden measured via nephelometry.',
  },
  {
    id: 'nad',
    name: 'NAD+ / NADH Redox',
    axis: 'Mitochondrial',
    unit: 'Ratio',
    baseline: 2.1,
    optimal: 4.8,
    score: 91,
    notes: 'Intracellular sirtuin co-factor ratio driving DNA repair kinetics.',
  },
  {
    id: 'hscrp',
    name: 'hs-CRP Inflammation',
    axis: 'Immunological',
    unit: 'mg/L',
    baseline: 1.9,
    optimal: 0.35,
    score: 96,
    notes: 'High-sensitivity vascular and systemic cytokine inflammatory index.',
  },
  {
    id: 'hba1c',
    name: 'Glycated HbA1c',
    axis: 'Metabolic',
    unit: '%',
    baseline: 5.7,
    optimal: 4.9,
    score: 89,
    notes: '90-day glycemic excursion and cellular glycation velocity marker.',
  },
  {
    id: 'cortisol',
    name: 'AM/PM Cortisol Rhythm',
    axis: 'Circadian Axis',
    unit: 'µg/dL',
    baseline: 11.4,
    optimal: 16.2,
    score: 92,
    notes: 'Diurnal HPA-axis slope synchronized with parasympathetic recovery.',
  },
];

function polarPoint(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function BiomarkerRadar({ onBookVisit }) {
  const [panels, setPanels] = useState(FALLBACK_PANELS);
  const [selectedId, setSelectedId] = useState('nad');
  const [showOptimal, setShowOptimal] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/biomarkers')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.panels?.length) {
          setPanels(data.panels);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selected = panels.find((p) => p.id === selectedId) || panels[0];
  const cx = 190;
  const cy = 190;
  const maxR = 128;
  const angleStep = 360 / panels.length;

  const baselinePoints = panels
    .map((p, idx) => {
      const ratio = Math.max(0.35, (p.score - 24) / 100);
      const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  const optimalPoints = panels
    .map((p, idx) => {
      const ratio = p.score / 100;
      const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className="relative z-10 w-full py-24 lg:py-28 px-6 lg:px-12 bg-[#faf2ee] text-[#1e1b19] border-y border-[#003527]/12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Swiss Editorial SVG Telemetry Chart */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[400px] bg-[#002218] border border-[#003527]/20 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#fed488]">
              <span>Serum Assay Vector</span>
              <button
                type="button"
                onClick={() => setShowOptimal((v) => !v)}
                className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
              >
                {showOptimal ? 'Day 1 vs Target' : 'Day 1 Baseline'}
              </button>
            </div>

            <svg viewBox="0 0 380 380" className="w-full h-auto overflow-visible">
              {[0.25, 0.5, 0.75, 1].map((scale, i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={maxR * scale}
                  fill="none"
                  stroke="#95d3ba"
                  strokeOpacity={i === 3 ? 0.35 : 0.14}
                  strokeWidth="1"
                />
              ))}

              {panels.map((p, idx) => {
                const outer = polarPoint(cx, cy, maxR, idx * angleStep);
                const labelPt = polarPoint(cx, cy, maxR + 24, idx * angleStep);
                const isSel = p.id === selected.id;
                return (
                  <g key={p.id}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#95d3ba"
                      strokeOpacity={isSel ? 0.65 : 0.18}
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isSel ? '#fed488' : '#b0f0d6'}
                      fontSize="10"
                      fontWeight={isSel ? '600' : '400'}
                      letterSpacing="0.14em"
                    >
                      {p.id.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              <polygon
                points={baselinePoints}
                fill="#95d3ba"
                fillOpacity="0.1"
                stroke="#95d3ba"
                strokeOpacity="0.5"
                strokeWidth="1.25"
                strokeDasharray="3 4"
              />

              {showOptimal && (
                <polygon
                  points={optimalPoints}
                  fill="#fed488"
                  fillOpacity="0.18"
                  stroke="#fed488"
                  strokeWidth="1.75"
                />
              )}

              {panels.map((p, idx) => {
                const ratio = (showOptimal ? p.score : Math.max(0.35, p.score - 24)) / 100;
                const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
                const isSel = p.id === selected.id;
                return (
                  <g
                    key={p.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(p.id)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSel ? 5.5 : 3.5}
                      fill={isSel ? '#fed488' : '#b0f0d6'}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#b0f0d6]/75">
              <span>NABL Tier-1 Reference</span>
              <span>4°C Cryo-Verified</span>
            </div>
          </div>
        </div>

        {/* Right: Clean Architectural Telemetry Ledger */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#775a00] font-semibold block">
              Clinical Telemetry Index
            </span>
            <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527] leading-tight">
              35 Fasting Biomarkers, Mapped to Action
            </h2>
            <p className="text-sm text-[#404944] font-light leading-relaxed max-w-xl">
              Select a clinical marker below to examine baseline measurements versus 90-day cohort
              optimization benchmarks.
            </p>
          </div>

          {/* Swiss Ledger Table */}
          <div className="border-y border-[#003527]/15 divide-y divide-[#003527]/10">
            {panels.map((p) => {
              const active = p.id === selected.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full py-4 px-3 flex flex-wrap items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#003527] text-white' : 'hover:bg-[#003527]/[0.03] text-[#1e1b19]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] block ${
                        active ? 'text-[#fed488]' : 'text-[#775a00]'
                      }`}
                    >
                      {p.axis}
                    </span>
                    <span className="font-serif-luxury text-xl">{p.name}</span>
                  </div>

                  <div className="flex items-center gap-6 sm:gap-10 text-xs">
                    <div>
                      <span
                        className={`text-[9px] uppercase tracking-wider block ${
                          active ? 'text-white/60' : 'text-[#404944]'
                        }`}
                      >
                        Baseline
                      </span>
                      <span className="font-medium">
                        {p.baseline} {p.unit}
                      </span>
                    </div>
                    <div>
                      <span
                        className={`text-[9px] uppercase tracking-wider block ${
                          active ? 'text-[#fed488]' : 'text-[#003527]'
                        }`}
                      >
                        Target
                      </span>
                      <span className={`font-semibold ${active ? 'text-[#fed488]' : 'text-[#003527]'}`}>
                        {p.optimal} {p.unit}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <p className="text-xs text-[#404944] font-light max-w-md leading-relaxed">
              <strong className="font-semibold text-[#003527]">{selected.name}:</strong>{' '}
              {selected.notes}
            </p>
            <button
              type="button"
              onClick={onBookVisit}
              className="self-start sm:self-auto inline-flex items-center gap-2.5 px-6 py-3 bg-[#003527] hover:bg-[#064e3b] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer shrink-0"
            >
              <span>Schedule Assay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

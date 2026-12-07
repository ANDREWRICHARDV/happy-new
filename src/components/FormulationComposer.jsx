import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PHASES = {
  am: {
    label: '07:30 AM · Cellular Activation',
    title: 'Morning Bio-Energy & NAD+ Precursor Pack',
    summary:
      'Formulated to elevate intracellular NAD+ synthesis, mitochondrial ATP output, and vascular endothelial nitric oxide ahead of peak cognitive hours.',
    image: '/assets/p1-artifact-sachets.jpg',
    actives: [
      { name: 'Enzymatic NMN (99.8%)', dose: '500 mg', role: 'Sirtuin & DNA repair co-factor' },
      { name: 'Ubiquinol CoQ10 (Kaneka)', dose: '200 mg', role: 'Mitochondrial electron transport' },
      { name: 'Pterostilbene + Quercetin', dose: '150 mg', role: 'Senolytic & AMPK activation' },
    ],
  },
  pm: {
    label: '09:30 PM · Parasympathetic Repair',
    title: 'Evening Autophagy & Cortisol Reset Pack',
    summary:
      'Calibrated for zero-stimulant nighttime recovery, attenuating evening cortisol elevation while supporting deep slow-wave cellular repair.',
    image: '/assets/p2-artifact-packs.jpg',
    actives: [
      { name: 'Trans-Resveratrol (Micronized)', dose: '250 mg', role: 'Overnight sirtuin expression' },
      { name: 'Sensoril + KSM-66 Ashwagandha', dose: '300 mg', role: 'HPA-axis cortisol modulation' },
      { name: 'Chelated Magnesium L-Threonate', dose: '400 mg', role: 'Blood-brain barrier neural calm' },
    ],
  },
};

export default function FormulationComposer({ onBookVisit }) {
  const [phase, setPhase] = useState('am');
  const current = PHASES[phase];

  return (
    <section className="w-full py-24 px-6 lg:px-12 bg-white border-b border-[#003527]/12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-7">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#775a00] font-semibold block mb-2">
              Chronobiological Compounding
            </span>
            <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
              AM / PM Sachet Architecture
            </h2>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex border border-[#003527]/20 bg-[#faf2ee]">
            <button
              type="button"
              onClick={() => setPhase('am')}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                phase === 'am'
                  ? 'bg-[#003527] text-white font-semibold'
                  : 'text-[#404944] hover:text-[#003527]'
              }`}
            >
              AM · Activation
            </button>
            <button
              type="button"
              onClick={() => setPhase('pm')}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                phase === 'pm'
                  ? 'bg-[#003527] text-white font-semibold'
                  : 'text-[#404944] hover:text-[#003527]'
              }`}
            >
              PM · Restoration
            </button>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block">
              {current.label}
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#003527]">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#404944] font-light leading-relaxed">
              {current.summary}
            </p>
          </div>

          <div className="divide-y divide-[#003527]/12 border-y border-[#003527]/12">
            {current.actives.map((act) => (
              <div key={act.name} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-[#003527]">{act.name}</div>
                  <div className="text-xs text-[#404944] font-light">{act.role}</div>
                </div>
                <span className="font-serif-luxury text-xl text-[#775a00] shrink-0">
                  {act.dose}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookVisit}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#003527] hover:bg-[#064e3b] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
          >
            <span>Customize My Formulation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden border border-[#003527]/15 bg-[#faf2ee]">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

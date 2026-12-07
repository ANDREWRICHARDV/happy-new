import React from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/clinicalData';

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-10 w-full bg-[#faf2ee] py-24 lg:py-28 px-6 lg:px-12 border-t border-[#003527]/10"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#775a00] font-semibold block mb-2.5">
            Discreet Clarity
          </span>
          <h2 className="font-serif-luxury text-4xl lg:text-5xl font-light text-[#003527]">
            Frequently Inquired
          </h2>
        </div>

        <div className="divide-y divide-[#003527]/15 border-y border-[#003527]/15">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-6 transition-all">
              <summary className="flex items-center justify-between cursor-pointer list-none gap-6 text-left font-serif-luxury text-xl lg:text-2xl font-normal text-[#1e1b19] hover:text-[#003527] transition-colors">
                <span>{item.q}</span>
                <span className="w-7 h-7 border border-[#003527]/20 flex items-center justify-center text-[#003527] transition-transform duration-300 group-open:rotate-45 shrink-0">
                  <Plus className="w-4 h-4" />
                </span>
              </summary>
              <div className="pt-4 pr-8 text-xs sm:text-sm text-[#404944] leading-relaxed font-light">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

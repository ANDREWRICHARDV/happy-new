import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, NAV_LINKS } from '../data/clinicalData';

export default function Header({ activeView, onNavigate, onOpenIntake }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeView]);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setMobileOpen(false);
  };

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 border-b transition-colors"
      style={{
        backgroundColor: 'rgba(255, 248, 245, 0.94)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderColor: 'rgba(0, 53, 39, 0.1)',
      }}
    >
      <div className="h-16 sm:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3 sm:gap-6">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-center gap-3.5 shrink-0 cursor-pointer text-left group"
          aria-label="Healthy & Happy Life Sciences Home"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Healthy & Happy Life Sciences"
            className="h-8 sm:h-9 w-auto object-contain transition-opacity group-hover:opacity-85"
          />
          <span className="hidden md:inline-block h-5 w-px bg-[#003527]/15" aria-hidden="true" />
          <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.28em] text-[#404944] font-medium whitespace-nowrap">
            Boat Club Road
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[12px] uppercase tracking-[0.16em] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#003527] font-semibold'
                    : 'text-[#404944] hover:text-[#003527]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#775a00] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenIntake}
            className="inline-flex items-center justify-center px-3.5 sm:px-6 py-2 sm:py-2.5 border border-[#003527] bg-[#003527] hover:bg-[#064e3b] text-white text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-medium whitespace-nowrap transition-all cursor-pointer"
          >
            <span className="sm:hidden">Book Visit</span>
            <span className="hidden sm:inline">Private Consultation</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-[#003527]/20 bg-white text-[#003527] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Champagne-Gold Editorial Scroll Progress Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#003527] via-[#775a00] to-[#fed488] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#fff8f5] border-b border-[#003527]/12 shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#003527]/10"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left py-3.5 text-sm tracking-wide transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isActive ? 'text-[#003527] font-semibold' : 'text-[#404944]'
                  }`}
                >
                  <div>
                    <span className="block">{item.label}</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#775a00]/80">
                      {item.subtitle}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#003527]">
                    {isActive ? 'Active' : '→'}
                  </span>
                </button>
              );
            })}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenIntake();
                }}
                className="w-full py-3 bg-[#003527] text-white text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer"
              >
                Schedule 3-Day Protocol · ₹14,999
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import IntakeDrawer from './components/IntakeDrawer';
import ArtifactInspectorModal from './components/ArtifactInspectorModal';
import OverviewView from './views/OverviewView';
import LongevityView from './views/LongevityView';
import SpatialView from './views/SpatialView';
import SanctuaryView from './views/SanctuaryView';

const VIEW_HASHES = ['overview', 'longevity', 'spatial', 'sanctuary'];

function getInitialView() {
  const h = window.location.hash.replace('#', '');
  return VIEW_HASHES.includes(h) ? h : 'overview';
}

export default function App() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [intakeOpen, setIntakeOpen] = useState(false);
  const [intakeNotes, setIntakeNotes] = useState('');
  const [inspectedArtifact, setInspectedArtifact] = useState(null);
  const [inspectUseGraphic, setInspectUseGraphic] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleNavigate = (viewId) => {
    if (!VIEW_HASHES.includes(viewId)) return;
    setActiveView(viewId);
    window.history.replaceState(null, '', `#${viewId}`);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const openBooking = (note = '') => {
    setIntakeNotes(typeof note === 'string' ? note : '');
    setIntakeOpen(true);
  };

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeView]);

  useEffect(() => {
    const onHashChange = () => setActiveView(getInitialView());
    const onScroll = () => setShowBackToTop(window.scrollY > 560);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleInspect = (artifact, useGraphic = false) => {
    setInspectedArtifact(artifact);
    setInspectUseGraphic(useGraphic);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#fff8f5]">
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenIntake={() => openBooking()}
      />

      <main className="relative z-10 flex-1 pt-16 sm:pt-20">
        {activeView === 'overview' && (
          <OverviewView
            onNavigate={handleNavigate}
            onBookVisit={() => openBooking()}
            onInspectArtifact={(item) => handleInspect(item, false)}
          />
        )}
        {activeView === 'longevity' && (
          <LongevityView
            onBookVisit={() => openBooking('Requested Baseline Biomarker & Compounding Dossier')}
            onInspectArtifact={handleInspect}
          />
        )}
        {activeView === 'spatial' && (
          <SpatialView
            onBookVisit={() => openBooking('Requested Spatial 3D & Photobiomodulation Consultation')}
            onInspectArtifact={handleInspect}
          />
        )}
        {activeView === 'sanctuary' && (
          <SanctuaryView
            onBookVisit={(suiteNote) =>
              openBooking(typeof suiteNote === 'string' ? suiteNote : 'Sanctuary Private Suite Inquiry')
            }
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenIntake={() => openBooking()} />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-40 w-10 h-10 bg-[#002218]/90 hover:bg-[#003527] text-[#fed488] border border-[#fed488]/35 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <IntakeDrawer
        isOpen={intakeOpen}
        initialNotes={intakeNotes}
        onClose={() => setIntakeOpen(false)}
      />

      <ArtifactInspectorModal
        artifact={inspectedArtifact}
        useGraphic={inspectUseGraphic}
        onClose={() => setInspectedArtifact(null)}
        onBookVisit={() => openBooking()}
      />
    </div>
  );
}

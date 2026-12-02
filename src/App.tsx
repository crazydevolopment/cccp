import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { CosmologySection } from './components/CosmologySection';
import { ArtifactGallery } from './components/ArtifactGallery';
import { RunicExplorer } from './components/RunicExplorer';
import { SourcesSection } from './components/SourcesSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <TimelineSection />
        <CosmologySection />
        <ArtifactGallery />
        <RunicExplorer />
        <SourcesSection />
      </main>

      <footer className="border-t border-stone-200 bg-[#F2EDE4]/60 py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-lg font-semibold text-[#1C1917]">
              Turon · VI–VII asrlar
            </p>
            <p className="text-xs text-stone-600 mt-0.5">
              Dasht va voha xalqlarining madaniy hayotiga bagʻishlangan ilmiy koʻrgazma (500–700-yillar)
            </p>
          </div>
          <nav aria-label="Quyi sahifa navigatsiyasi" className="flex flex-wrap items-center gap-6 text-xs text-stone-600">
            <a href="#overview" className="hover:text-[#1C1917] transition-colors">
              Kirish
            </a>
            <a href="#chronology" className="hover:text-[#1C1917] transition-colors">
              Xronologiya
            </a>
            <a href="#cosmology" className="hover:text-[#1C1917] transition-colors">
              Kosmologiya
            </a>
            <a href="#artifacts" className="hover:text-[#1C1917] transition-colors">
              Osori-atiqalar
            </a>
            <a href="#script" className="hover:text-[#1C1917] transition-colors">
              Runik yozuv
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

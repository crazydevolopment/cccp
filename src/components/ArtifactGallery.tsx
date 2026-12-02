import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ARTIFACTS, ArtifactItem } from '../data/turanContent';
import { ArchivalImage } from './ArchivalImage';

type ArtifactCategory = 'Barchasi' | ArtifactItem['category'];

const CATEGORIES: Array<{ id: ArtifactCategory; label: string }> = [
  { id: 'Barchasi', label: 'Barcha osori-atiqalar' },
  { id: 'Haykaltaroshlik va devoriy suratlar', label: 'Haykal va devoriy surat' },
  { id: 'Metallsozlik', label: 'Metallsozlik' },
  { id: 'Toʻqimachilik va musiqa', label: 'Toʻqimachilik va musiqa' },
];

export function ArtifactGallery() {
  const [category, setCategory] = useState<ArtifactCategory>('Barchasi');
  const [selectedArtifact, setSelectedArtifact] = useState<ArtifactItem | null>(null);

  const visibleArtifacts =
    category === 'Barchasi' ? ARTIFACTS : ARTIFACTS.filter((item) => item.category === category);

  useEffect(() => {
    if (!selectedArtifact) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedArtifact(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArtifact]);

  return (
    <section id="artifacts" className="py-16 md:py-24 border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-2">
              03-boʻlim · Moddiy madaniyat va hunarmandchilik
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
              Muzey osori-atiqalar katalogi
            </h2>
            <p className="mt-2 text-sm text-stone-600 max-w-xl leading-relaxed">
              VI–VII asr Turon tosh oʻymakorligi, mineral devoriy tasvirlari, zargarlik, shoyi
              toʻqimachiligi va musiqa sanʼatini aks ettiruvchi besh noyob namuna.
            </p>
          </div>

          <div
            role="group"
            aria-label="Osori-atiqalarni turi boʻyicha saralash"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300/80 rounded-sm self-start"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                  category === cat.id
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Museum Catalog Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleArtifacts.map((item, idx) => (
            <article
              key={item.id}
              className={`group flex flex-col border border-stone-200 bg-[#FBF9F5] transition-colors duration-150 hover:border-stone-400 ${
                idx === 0 && category === 'Barchasi' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedArtifact(item)}
                className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
              >
                <div className="p-3 bg-[#F2EDE4]/60 border-b border-stone-200 overflow-hidden">
                  <ArchivalImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    className="group-hover:[&_img]:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono tabular-nums">{item.accessionNo}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#1C1917] group-hover:text-[#1E3A8A] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {item.shortCaption}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs font-medium text-[#1E3A8A]">
                    <span>Pasport maʼlumotini koʻrish</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Museum Accession Detail Modal */}
      {selectedArtifact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/65 backdrop-blur-[2px]"
          onClick={() => setSelectedArtifact(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="accession-modal-title"
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-stone-300 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
              <div className="flex items-center gap-2 text-xs font-mono text-stone-500 tabular-nums">
                <span>{selectedArtifact.accessionNo}</span>
                <span aria-hidden="true">/</span>
                <span className="font-sans">{selectedArtifact.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtifact(null)}
                aria-label="Pasport oynasini yopish"
                className="inline-flex items-center justify-center w-9 h-9 text-stone-600 hover:text-[#1C1917] hover:bg-[#EBE6DF] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 bg-[#EBE6DF] p-3 border border-stone-200">
                <ArchivalImage
                  src={selectedArtifact.imageUrl}
                  alt={selectedArtifact.imageAlt}
                  aspectClassName="aspect-[4/3]"
                />
                <p className="mt-3 font-serif italic text-xs text-stone-600">
                  {selectedArtifact.imageAlt}
                </p>
              </div>

              <div className="lg:col-span-6">
                <h3
                  id="accession-modal-title"
                  className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917]"
                >
                  {selectedArtifact.title}
                </h3>

                <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200 text-sm">
                  <div className="py-2.5 grid grid-cols-3 gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      Davri
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">{selectedArtifact.date}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      Hududi
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">{selectedArtifact.origin}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      Ashyosi
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">{selectedArtifact.medium}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      Oʻlchamlari
                    </dt>
                    <dd className="col-span-2 font-mono text-xs text-[#1C1917] tabular-nums">
                      {selectedArtifact.dimensions}
                    </dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      Topilgan joyi
                    </dt>
                    <dd className="col-span-2 text-stone-700">{selectedArtifact.provenance}</dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#854D0E] mb-2">
                    Ilmiy sharh
                  </h4>
                  <p className="text-sm md:text-[15px] leading-[1.7] text-stone-700">
                    {selectedArtifact.curatorialEssay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

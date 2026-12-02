import { useState } from 'react';
import { PRIMARY_WITNESSES, PrimaryWitness } from '../data/turanContent';

type TraditionFilter = 'Barchasi' | PrimaryWitness['tradition'];

const TRADITIONS: Array<{ id: TraditionFilter; label: string }> = [
  { id: 'Barchasi', label: 'Barcha anʼanalar' },
  { id: 'Vizantiya', label: 'Vizantiya' },
  { id: 'Xitoy', label: 'Xitoy' },
  { id: 'Soʻgʻd', label: 'Soʻgʻd' },
  { id: 'Epigrafika', label: 'Epigrafika' },
];

export function SourcesSection() {
  const [tradition, setTradition] = useState<TraditionFilter>('Barchasi');

  const filteredWitnesses =
    tradition === 'Barchasi'
      ? PRIMARY_WITNESSES
      : PRIMARY_WITNESSES.filter((w) => w.tradition === tradition);

  return (
    <section id="sources" className="py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-2">
              05-boʻlim · Birlamchi guvohlar va arxiv
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
              Zamondosh solnomalar va huquqiy hujjatlar
            </h2>
            <p className="mt-2 text-sm text-stone-600 max-w-xl leading-relaxed">
              VI–VII asrlarda Turon saroylari, liboslari va qonunlarini bevosita kuzatib yozib
              qoldirgan elchilar, rohib sayyohlar hamda voha kotiblarining guvohliklari.
            </p>
          </div>

          <div
            role="group"
            aria-label="Manbalarni yozma anʼana boʻyicha saralash"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300/80 rounded-sm self-start"
          >
            {TRADITIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTradition(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                  tradition === item.id
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Witness Excerpts Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredWitnesses.map((witness) => (
            <article
              key={witness.id}
              className="p-6 md:p-8 border border-stone-200 bg-[#FBF9F5] flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-medium text-[#1E3A8A]">{witness.tradition}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{witness.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{witness.location}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
                  {witness.author}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{witness.work}</p>

                <blockquote className="mt-5 pt-5 border-t border-stone-200 font-serif italic text-lg leading-relaxed text-[#1C1917]">
                  {witness.excerpt}
                </blockquote>
              </div>

              <p className="mt-5 pt-4 border-t border-stone-200/70 text-sm leading-relaxed text-stone-600">
                {witness.commentary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

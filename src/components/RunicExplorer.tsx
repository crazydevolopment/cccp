import { useState } from 'react';
import { RUNIC_LEXEMES, RunicLexeme } from '../data/turanContent';

type GlyphId = RunicLexeme['glyphIds'][number];

const GLYPH_META: Record<GlyphId, { path: string; label: string }> = {
  t1: {
    label: 't¹ (qattiq t)',
    path: 'M12 10 L36 10 M24 10 L24 44 M14 26 L34 26',
  },
  t2: {
    label: 't² (yumshoq t)',
    path: 'M24 8 L24 44 M10 24 L24 10 L38 24 M15 44 L33 44',
  },
  n2: {
    label: 'ŋ / n² (burun)',
    path: 'M24 8 L24 44 M13 18 L24 8 L35 18 M13 30 L24 20 L35 30',
  },
  g2: {
    label: 'g² (yumshoq g)',
    path: 'M12 10 L36 10 L12 44 M20 26 L36 26 L36 44',
  },
  r2: {
    label: 'r² (yumshoq r)',
    path: 'M14 44 L14 14 L24 8 L34 14 L34 44 M14 28 L34 28',
  },
  i: {
    label: 'i / ï (tor unli)',
    path: 'M24 8 L24 44 M14 16 L24 26 L34 16',
  },
  ue: {
    label: 'ö / ü (lablangan)',
    path: 'M12 10 L12 36 L24 44 L36 36 L36 10 M12 22 L36 22',
  },
  k2: {
    label: 'k² (yumshoq k)',
    path: 'M14 8 L14 44 M34 8 L14 26 L34 44',
  },
  l2: {
    label: 'l² (yumshoq l)',
    path: 'M24 8 L24 44 M12 14 L24 26 M36 14 L24 26',
  },
  b2: {
    label: 'b¹ / b² (lab undoshi)',
    path: 'M14 44 L14 10 L34 18 L14 28 L34 44',
  },
  d2: {
    label: 'd¹ / d² (tish undoshi)',
    path: 'M12 14 L24 8 L36 14 M16 14 L16 44 M32 14 L32 44',
  },
  o: {
    label: 'o / u (qattiq unli)',
    path: 'M14 10 L34 10 L24 26 L34 44 L14 44 Z',
  },
  q: {
    label: 'q (chuqur til orqa)',
    path: 'M24 8 L10 38 L38 38 Z M24 22 L24 46',
  },
  gh: {
    label: 'gʻ (sirgʻaluvchi)',
    path: 'M12 12 L24 26 L36 12 M12 42 L24 28 L36 42',
  },
  a: {
    label: 'a / e (keng unli)',
    path: 'M12 44 L24 10 L36 44 M16 30 L32 30',
  },
};

export function RunicExplorer() {
  const [selectedId, setSelectedId] = useState<string>(RUNIC_LEXEMES[0].id);
  const activeLexeme = RUNIC_LEXEMES.find((l) => l.id === selectedId) ?? RUNIC_LEXEMES[0];

  return (
    <section id="script" className="py-16 md:py-24 border-b border-stone-200/90 bg-[#F2EDE4]/45">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-2">
              04-boʻlim · Epigrafika va ogʻzaki anʼana
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
              Runik yozuv va devonxona savodxonligi
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            VII asr oxiriga kelib, Turon kotiblari soʻgʻd yozuvi bilan bir qatorda qadimgi turkiy
            tilni toshga oʻyish uchun qulay boʻlgan 38 belgili milliy runik alifboni qoʻllay
            boshladilar.
          </p>
        </div>

        {/* Interactive Script Workbench */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Lexeme Selector List */}
          <div className="lg:col-span-4 space-y-2.5" role="tablist" aria-label="Qadimgi turkiy runik soʻzlar">
            {RUNIC_LEXEMES.map((lexeme) => {
              const isSelected = lexeme.id === activeLexeme.id;
              return (
                <button
                  key={lexeme.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(lexeme.id)}
                  className={`w-full text-left p-4 border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    isSelected
                      ? 'bg-[#FBF9F5] border-[#1E3A8A]'
                      : 'bg-[#FBF9F5]/60 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span>{lexeme.category}</span>
                    <span className="font-mono text-[11px]">{lexeme.ipa}</span>
                  </div>
                  <div className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                    {lexeme.transliteration}
                  </div>
                  <div className="mt-0.5 text-xs text-stone-600 truncate">{lexeme.meaning}</div>
                </button>
              );
            })}
          </div>

          {/* Stone Stele Inspection Panel */}
          <div className="lg:col-span-8 border border-stone-300 bg-[#FBF9F5] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-stone-200">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span>{activeLexeme.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Oʻqish yoʻnalishi: Oʻngdan → Chapga</span>
              </div>
              <span className="font-mono text-xs text-stone-500 tabular-nums">
                Qadimgi turkiy yozuv · {activeLexeme.ipa}
              </span>
            </div>

            {/* Carved Stele Glyph Display */}
            <div className="my-8 p-6 md:p-8 bg-[#EBE6DF]/75 border border-stone-200 flex flex-col items-center justify-center">
              <div
                className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
                aria-label={`${activeLexeme.transliteration} soʻzining oʻngdan chapga oʻqiladigan runik belgilari`}
              >
                {activeLexeme.glyphIds.map((glyphId, index) => {
                  const glyph = GLYPH_META[glyphId];
                  return (
                    <div key={`${glyphId}-${index}`} className="flex flex-col items-center">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FBF9F5] border border-stone-300 flex items-center justify-center p-2.5">
                        <svg viewBox="0 0 48 52" className="w-full h-full" aria-hidden="true">
                          <path
                            d={glyph.path}
                            fill="none"
                            stroke="#1C1917"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="mt-2 font-mono text-[11px] text-stone-600">
                        {glyph.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 text-center">
                <div className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917]">
                  {activeLexeme.transliteration}
                </div>
                <p className="mt-1 text-sm text-[#854D0E] font-medium">{activeLexeme.meaning}</p>
              </div>
            </div>

            {/* Epigraphic & Historical Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Imlo tuzilishi
                </h4>
                <p className="text-sm leading-relaxed text-stone-700">
                  {activeLexeme.epigraphicNote}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Bitiktosh konteksti
                </h4>
                <p className="text-sm leading-relaxed text-stone-700">
                  {activeLexeme.inscriptionContext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

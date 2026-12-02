import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { CORRIDOR_NODES, ERAS } from '../data/turanContent';

export function TimelineSection() {
  const [selectedEraId, setSelectedEraId] = useState<string>(ERAS[1].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CORRIDOR_NODES[2].id);

  const activeEra = ERAS.find((e) => e.id === selectedEraId) ?? ERAS[0];
  const activeNode = CORRIDOR_NODES.find((n) => n.id === selectedNodeId) ?? CORRIDOR_NODES[0];

  return (
    <section id="chronology" className="py-16 md:py-24 border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-2">
              01-boʻlim · Xronologiya va geografiya
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
              Dasht va vohalar uygʻunligining ikki asri
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            500–700-yillar oraligʻida yirik xoqonliklar va Buyuk Ipak yoʻli shaharlari Turon
            madaniy qiyofasini qanday shakllantirganini koʻrish uchun tarixiy bosqichni tanlang.
          </p>
        </div>

        {/* Interactive Era Selector Rail */}
        <div
          role="tablist"
          aria-label="Turon tarixiy bosqichlari"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-[#F2EDE4]/50 divide-y sm:divide-y-0 sm:divide-x divide-stone-200"
        >
          {ERAS.map((era) => {
            const isSelected = era.id === activeEra.id;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedEraId(era.id)}
                className={`text-left p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A8A] ${
                  isSelected
                    ? 'bg-[#FBF9F5] text-[#1C1917] border-b-2 border-b-[#1E3A8A]'
                    : 'bg-transparent text-stone-600 hover:bg-[#FBF9F5]/60 hover:text-[#1C1917]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  <span className={isSelected ? 'text-[#1E3A8A] font-medium' : 'text-stone-500'}>
                    {era.index}. {era.years}
                  </span>
                </div>
                <div className="mt-2 font-serif text-lg font-semibold leading-snug text-[#1C1917]">
                  {era.title}
                </div>
                <div className="mt-1 text-xs text-stone-500 truncate">{era.center}</div>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 70/30 Active Era Reading Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 70% Narrative Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-mono tabular-nums mb-3">
              <span>{activeEra.index}-bosqich</span>
              <span aria-hidden="true">/</span>
              <span>{activeEra.years}</span>
              <span aria-hidden="true">/</span>
              <span className="font-sans text-stone-600">{activeEra.center}</span>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917]">
              {activeEra.title}
            </h3>
            <p className="mt-1 font-serif italic text-lg text-stone-600">{activeEra.subtitle}</p>

            <p className="mt-5 text-[16px] leading-[1.75] text-stone-800 max-w-prose">
              {activeEra.summary}
            </p>

            <div className="mt-8 pt-6 border-t border-stone-200">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-4 font-sans">
                Asosiy madaniy jarayonlar
              </h4>
              <ul className="space-y-3">
                {activeEra.culturalMarkers.map((marker, idx) => (
                  <li key={idx} className="flex items-baseline gap-3 text-sm leading-relaxed text-stone-700">
                    <span className="font-mono text-xs text-[#854D0E] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{marker}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 30% Margin Notes & Key Figures */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-[#F2EDE4]/80 border border-stone-200">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#854D0E] font-sans">
                {activeEra.marginNote.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                {activeEra.marginNote.detail}
              </p>
            </div>

            <div className="p-6 border border-stone-200 bg-[#FBF9F5]">
              <p className="text-xs font-semibold tracking-wider uppercase text-stone-500 font-sans">
                Tarixiy shaxslar
              </p>
              <p className="mt-2.5 font-serif text-lg leading-snug text-[#1C1917]">
                {activeEra.keyFigures}
              </p>
            </div>
          </aside>
        </div>

        {/* Silk Road Cultural Corridor Waypoints */}
        <div className="mt-16 pt-12 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Geomadaniy yoʻnalish: Oʻrxundan Zarafshongacha
              </h3>
              <p className="text-sm text-stone-600 mt-1">
                Turonning koʻchmanchi qarorgohlari va voha hunarmandchilik shaharlarini bogʻlagan
                toʻrt asosiy markaz bilan tanishing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORRIDOR_NODES.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-5 border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                      selected
                        ? 'bg-[#F2EDE4] border-[#1E3A8A]'
                        : 'bg-[#FBF9F5] border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span>{node.region}</span>
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          selected ? 'text-[#1E3A8A]' : 'text-stone-400'
                        }`}
                      />
                    </div>
                    <div className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
                      {node.name}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-stone-500 tabular-nums">
                      {node.coordinates}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 bg-[#F2EDE4]/70 border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-stone-500 tabular-nums">
                  <span>{activeNode.coordinates}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-[#854D0E] font-medium">{activeNode.role}</span>
                </div>
                <h4 className="mt-3 font-serif text-2xl font-semibold text-[#1C1917]">
                  {activeNode.name}
                </h4>
                <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-stone-700">
                  {activeNode.description}
                </p>
              </div>

              {/* Clean SVG Corridor Schematic */}
              <div className="mt-6 pt-5 border-t border-stone-300/70">
                <svg
                  viewBox="0 0 420 56"
                  className="w-full h-14 overflow-visible"
                  aria-label="Oʻrxun, Oltoy, Suyob va Samarqandni bogʻlovchi sharq-gʻarb yoʻnalishi chizmasi"
                >
                  <line
                    x1="28"
                    y1="22"
                    x2="392"
                    y2="22"
                    stroke="#A8A29E"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                  {CORRIDOR_NODES.map((n, i) => {
                    const x = 392 - i * 121;
                    const isCurrent = n.id === activeNode.id;
                    return (
                      <g key={n.id}>
                        <circle
                          cx={x}
                          cy={22}
                          r={isCurrent ? 6 : 4}
                          fill={isCurrent ? '#1E3A8A' : '#FBF9F5'}
                          stroke={isCurrent ? '#1E3A8A' : '#78716C'}
                          strokeWidth="1.5"
                        />
                        <text
                          x={x}
                          y={46}
                          textAnchor="middle"
                          className="text-[10px] fill-stone-600 font-sans"
                        >
                          {n.name.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

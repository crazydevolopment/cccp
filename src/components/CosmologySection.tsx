import { useState } from 'react';
import { LIFESTYLE_ASPECTS } from '../data/turanContent';

type LifestyleFilter = 'both' | 'steppe' | 'oasis';

export function CosmologySection() {
  const [viewMode, setViewMode] = useState<LifestyleFilter>('both');

  return (
    <section id="cosmology" className="py-16 md:py-24 border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="pb-8 border-b border-stone-200">
          <p className="text-xs font-medium tracking-wide text-[#854D0E] mb-2">
            02-boʻlim · Kosmologiya, marosimlar va kundalik hayot
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight max-w-3xl">
            Mangu Koʻk Osmon ostida: eʼtiqod va turmush tartibi
          </h2>
        </div>

        {/* Asymmetric 70/30 Editorial Essay + Cosmological Diagram */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* 70% Reading Column */}
          <div className="lg:col-span-8">
            <p className="text-[16px] md:text-[17px] leading-[1.78] text-stone-800 max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#1C1917]">
              VI–VII asrlarda Turon dashtida yashagan ajdodlar tasavvurida koinot jonli va tartibli
              bir butunlik edi. Yuqorida <em>Koʻk Tangri</em> — mangu osmon, davlat quti (<em>qut</em>)
              va olam nizomining manbai turar, pastda esa togʻ choʻqqilari, daryolar va buloqlar
              ruhlarini oʻzida jamlagan <em>Yer-Suv</em> bilan uygʻun <em>Yagʻiz Yer</em> yastanib
              yotardi. Bu ikki qutb oraligʻida insonlar jamoasi (<em>budun</em>) chaqaloqlar va
              onalar homiysi <em>Umay</em> panohida, odat huquqi (<em>törü</em>) hamda mavsumiy
              qurultoylar asosida umr kechirgan.
            </p>

            <p className="mt-6 text-[16px] md:text-[17px] leading-[1.78] text-stone-800 max-w-prose">
              Turon boʻylab diniy hayot bagʻrikengligi va rang-barangligi bilan ajralib turardi.
              Oltoy va Yettisuvdagi kigiz <em>oʻrdularda</em> <em>qam</em> (shomon)lar olov bilan
              poklash, ot qurbonligi va dafn marosimlari — <em>yugʻ</em>ni ado etib, marhum chodiri
              atrofida ot choptirganlar va tongga qaratib tosh <em>balbal</em>lar tiklaganlar. Ayni
              paytda bir necha haftalik masofadagi Samarqand va Panjikentda Turon zodagonlari
              zardushtiylik otashkadalariga kirib, buddaviy <em>vihara</em>larga homiylik qilgan va
              karvon yoʻlidagi suriyalik nasroniy ruhoniylar bilan suhbatlashganlar.
            </p>

            {/* Editorial Pull Quote (top & bottom hairline dividers, no left bar) */}
            <blockquote className="my-10 py-7 border-y border-stone-300/80 max-w-2xl">
              <p className="font-serif italic text-2xl md:text-[28px] leading-[1.35] text-[#1C1917]">
                «Yuqorida koʻk osmon, pastda qoʻngʻir yer yaratilganda, ikkisi orasida inson
                zoti yaratildi — ularning ustidan esa qonun oʻrnatish va tarqoq elni birlashtirish
                uchun ajdodlarimiz xoqon boʻlib oʻtirdilar.»
              </p>
              <footer className="mt-4 text-xs font-mono tracking-wide text-stone-500">
                Oʻrxun bitiktosh anʼanasi · VII asr oxiri — VIII asr boshi
              </footer>
            </blockquote>

            <p className="text-[16px] md:text-[17px] leading-[1.78] text-stone-800 max-w-prose">
              Kundalik hayot yaylov va bozor maromiga boʻysungan. Bahor va kuzda chorvadorlar
              yigʻma tol panjarali (<em>kerege</em>) va egma yogʻoch tutun tuynugiga (<em>tunduk</em>)
              ega kigiz oʻtovlarni pasttekislik qishlovlaridan baland togʻ yaylovlariga koʻchirganlar.
              Doirasimon oʻtov ichida har bir taraf alohida maʼno kasb etgan: oʻrtada tuynuk
              ostida oʻchoq yongan, sharqiy eshik qarshisidagi <em>toʻr</em>da hurmatli oqsoqollar va
              muqaddas tasvirlar joylashgan, mehmonlar uchun esa charm meshlarda qimiz saqlangan.
            </p>
          </div>

          {/* 30% Margin Column: Bespoke SVG Yurt & Cosmology Cross-Section */}
          <aside className="lg:col-span-4 space-y-6">
            <figure className="border border-stone-200 bg-[#F2EDE4]/70 p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-3">
                Chizma · Dasht oʻtovining koinot oʻqi
              </div>
              <svg
                viewBox="0 0 320 270"
                className="w-full h-auto"
                role="img"
                aria-label="Koʻk Tangri tuynugi, oʻchoq va hurmatli toʻr oʻrnini koʻrsatuvchi VII asr Turon oʻtovining kesma chizmasi"
              >
                {/* Sky & Horizon */}
                <path
                  d="M20 90 Q160 15 300 90"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <text x="160" y="28" textAnchor="middle" className="text-[11px] fill-[#1E3A8A] font-serif italic">
                  Koʻk Tangri (Yuqori Osmon)
                </text>

                {/* Tündük Smoke Ring */}
                <ellipse cx="160" cy="84" rx="28" ry="8" fill="#FBF9F5" stroke="#854D0E" strokeWidth="1.75" />
                <line x1="142" y1="84" x2="178" y2="84" stroke="#854D0E" strokeWidth="1" />
                <line x1="160" y1="76" x2="160" y2="92" stroke="#854D0E" strokeWidth="1" />

                {/* Yurt Roof Struts (Uuk) */}
                <path
                  d="M132 84 L48 148 L48 216 L272 216 L272 148 L188 84"
                  fill="#FBF9F5"
                  stroke="#292524"
                  strokeWidth="1.5"
                />
                <line x1="148" y1="90" x2="88" y2="148" stroke="#A8A29E" strokeWidth="0.9" />
                <line x1="172" y1="90" x2="232" y2="148" stroke="#A8A29E" strokeWidth="0.9" />
                <line x1="48" y1="148" x2="272" y2="148" stroke="#78716C" strokeWidth="1" strokeDasharray="2 2" />

                {/* Lattice Wall Hatch (Keregü) */}
                <path
                  d="M58 156 L82 208 M82 156 L58 208 M238 156 L262 208 M262 156 L238 208"
                  stroke="#A8A29E"
                  strokeWidth="1"
                />

                {/* Central Hearth (Ot) */}
                <ellipse cx="160" cy="216" rx="22" ry="5" fill="#EBE6DF" stroke="#854D0E" strokeWidth="1.25" />
                <path
                  d="M153 213 C153 200, 160 198, 160 190 C164 198, 168 203, 167 213 Z"
                  fill="#9A3412"
                  opacity="0.85"
                />
                <line x1="160" y1="184" x2="160" y2="96" stroke="#854D0E" strokeWidth="0.9" strokeDasharray="3 3" />

                {/* Labels */}
                <text x="160" y="70" textAnchor="middle" className="text-[10px] fill-[#854D0E] font-mono">
                  TUNDUK
                </text>
                <text x="160" y="234" textAnchor="middle" className="text-[10px] fill-stone-700 font-sans font-medium">
                  Markaziy oʻchoq (Muqaddas oʻq)
                </text>
                <text x="48" y="248" textAnchor="start" className="text-[10px] fill-stone-600 font-sans">
                  Toʻr (Hurmatli gʻarbiy oʻrin)
                </text>
                <text x="276" y="248" textAnchor="end" className="text-[10px] fill-stone-600 font-sans">
                  Sharqiy eshik
                </text>
              </svg>
              <figcaption className="mt-3 pt-3 border-t border-stone-300/70 font-serif italic text-xs text-stone-600 leading-relaxed">
                2-rasm — Turon kigiz oʻtovining (<em>öy</em>) kesma tarxi. Yer oʻchogʻidan koʻtarilgan
                tutun <em>tunduk</em> tuynugi orqali osmonga oʻrlab, uy makonini koinot tartibi bilan
                bogʻlaydi.
              </figcaption>
            </figure>

            <div className="p-5 border border-stone-200 bg-[#FBF9F5]">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Hoshiyadagi izoh · Kamar nishoni
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                VI–VII asrlarda Turon erkaklari taqqan bronza yoki zarhallangan kumush qoplamali
                charm kamar (<em>kemer</em>) huquqiy martaba belgisi boʻlgan; kamarni yechish
                fuqarolik maqomidan mahrum boʻlishni anglatgan.
              </p>
            </div>
          </aside>
        </div>

        {/* Interactive Steppe Ordu vs. Transoxian Oasis Matrix */}
        <div className="mt-16 pt-12 border-t border-stone-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917]">
                Ikki olam muloqoti: Dasht oʻrdusi va Movarounnahr vohasi
              </h3>
              <p className="mt-1 text-sm text-stone-600 max-w-2xl">
                Yettisuvdagi koʻchmanchi xoqon qarorgohlari hamda Zarafshon boʻyidagi mustahkam
                soʻgʻd shaharlari oʻrtasidagi kundalik madaniy hayotni solishtiring.
              </p>
            </div>

            {/* Clean Segmented Filter Buttons */}
            <div
              role="group"
              aria-label="Taqqoslash koʻrinishi"
              className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-stone-300/80 rounded-sm self-start"
            >
              {[
                { id: 'both' as const, label: 'Yonma-yon' },
                { id: 'steppe' as const, label: 'Dasht oʻrdusi' },
                { id: 'oasis' as const, label: 'Soʻgʻd vohasi' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    viewMode === tab.id
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-stone-600 hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-stone-200 bg-[#FBF9F5] divide-y divide-stone-200">
            {LIFESTYLE_ASPECTS.map((row) => (
              <div
                key={row.domain}
                className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200"
              >
                <div className="lg:col-span-3 p-5 bg-[#F2EDE4]/50 flex items-start">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">{row.domain}</h4>
                </div>

                {(viewMode === 'both' || viewMode === 'steppe') && (
                  <div
                    className={`${
                      viewMode === 'both' ? 'lg:col-span-4' : 'lg:col-span-9'
                    } p-5`}
                  >
                    <p className="text-xs font-mono uppercase tracking-wider text-[#854D0E] mb-2">
                      Dasht oʻrdusi (Koʻchmanchi muhit)
                    </p>
                    <p className="text-sm leading-relaxed text-stone-700">{row.steppeOrdu}</p>
                  </div>
                )}

                {(viewMode === 'both' || viewMode === 'oasis') && (
                  <div
                    className={`${
                      viewMode === 'both' ? 'lg:col-span-5' : 'lg:col-span-9'
                    } p-5`}
                  >
                    <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A] mb-2">
                      Movarounnahr vohasi (Panjikent va Samarqand)
                    </p>
                    <p className="text-sm leading-relaxed text-stone-700">{row.sogdianOasis}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

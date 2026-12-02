import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/turanContent';
import { ArchivalImage } from './ArchivalImage';

const EXHIBITION_METRICS = [
  { label: 'Davriy qamrov', value: '500 — 700 yillar', note: 'Birinchi va Gʻarbiy xoqonliklar' },
  { label: 'Geografik hudud', value: 'Oltoydan Amudaryogacha', note: 'Dasht va Movarounnahr vohalari' },
  { label: 'Yozuv anʼanalari', value: 'Runik va Soʻgʻd', note: 'Epigrafik va devonxona yozuvi' },
  { label: 'Madaniy sintez', value: 'Dasht va Voha', note: 'Koʻchmanchi va shahar sanʼati' },
];

export function HeroSection() {
  return (
    <section id="overview" className="pt-10 pb-14 md:pt-14 md:pb-20 border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Asymmetric Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Curatorial Lead */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-stone-500 font-medium mb-5">
                <span>Ilmiy koʻrgazma</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">500–700 yillar</span>
                <span aria-hidden="true">·</span>
                <span>Yevroosiyo dashti va Soʻgʻdiyona</span>
              </div>

              <h1 className="font-serif text-[clamp(2.35rem,4.1vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#1C1917] max-w-xl">
                Turon xalqlarining madaniy hayoti
              </h1>

              <p className="mt-5 text-base md:text-[17px] leading-[1.68] text-stone-700 max-w-prose">
                VI va VII asrlar davomida Amudaryodan shimoldagi kengliklar tarqoq chorvador
                qabilalar makonidan Yevroosiyo sivilizatsiyasining yorqin oʻchogʻiga aylandi. Oltoy
                eteklaridagi kigiz oʻtov saroylardan Panjikentning lojuvard naqshli mehmonxonalarigacha
                boʻlgan hududda otliq elatlar va soʻgʻd hunarmandlari bronza, shoyi, kuy hamda
                tosh bitiklarga asoslangan mushtarak madaniyat yaratdilar.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-wrap items-center gap-4">
              <a
                href="#chronology"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#1E3A8A] hover:bg-[#172D6B] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
              >
                <span>Koʻrgazmaga kirish</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#artifacts"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1C1917] border border-stone-300 hover:border-[#1C1917] bg-transparent transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
              >
                <span>Osori-atiqalar katalogi</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Exhibition Marquee Visual */}
          <div className="lg:col-span-7 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="flex-1 border border-stone-200 bg-[#EBE6DF] p-2 sm:p-3">
                <ArchivalImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  aspectClassName="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[420px]"
                />
              </div>
              <figcaption className="mt-3 font-serif italic text-xs sm:text-sm text-stone-600">
                {HERO_IMAGE.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Curatorial Fact Strip */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-[#F2EDE4]/70 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
          {EXHIBITION_METRICS.map((metric) => (
            <div key={metric.label} className="p-5">
              <dt className="text-xs text-stone-500 font-medium">{metric.label}</dt>
              <dd className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917] tabular-nums">
                {metric.value}
              </dd>
              <p className="mt-1 text-xs text-stone-600">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

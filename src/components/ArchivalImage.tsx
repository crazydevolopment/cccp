import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function ArchivalImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EBE6DF] border border-stone-300/80 text-stone-600 p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#854D0E] mb-3 opacity-80" strokeWidth={1.5} />
        <p className="font-serif text-base text-[#1C1917] max-w-xs leading-snug">{alt}</p>
        <span className="mt-2 font-mono text-[11px] tracking-wider uppercase text-stone-500">
          Arxiv tasviri mavjud emas
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EBE6DF] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </div>
  );
}

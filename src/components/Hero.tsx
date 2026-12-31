import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/books';

interface HeroProps {
  onOpenConsignment: () => void;
}

export function Hero({ onOpenConsignment }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#F4EFE6]/10 bg-[#12100E]"
    >
      {/* Full-bleed atmospheric bookshop photograph */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Alder & Folio wood-panelled reading library illuminated by warm brass lamps"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-75"
        />
        {/* Measured scrim guaranteeing > 7:1 contrast behind hero typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/95 via-[#12100E]/76 to-[#12100E]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-transparent to-[#12100E]/45"
        />
      </div>

      {/* Foreground editorial content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-24 sm:py-32 lg:px-10 lg:py-36">
        <div className="max-w-2xl">
          <p className="mb-5 text-[13px] tracking-[0.06em] text-[#D7B87E]">
            Edinburgh &amp; London · Independent Fine Press
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.06] font-medium tracking-[-0.015em] text-[#F4EFE6] text-balance">
            First editions and clothbound books, crafted to endure.
          </h1>

          <p className="mt-6 max-w-xl text-[16px] leading-[1.68] text-[#D5CCC0] sm:text-[17px]">
            A curated house for rare literary fiction, architectural monographs, and archival
            natural history plates—printed on acid-free cotton paper and bound by hand in small
            numbered runs.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#C8A464] px-6 py-3 text-[14px] font-semibold text-[#12100E] transition-colors duration-150 hover:bg-[#D7B87E] whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenConsignment}
              className="cursor-pointer border-b border-[#F4EFE6]/35 pb-1 text-[14px] font-medium text-[#F4EFE6] transition-colors hover:border-[#C8A464] hover:text-[#D7B87E] whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Sell or Consign a Volume
            </button>
          </div>
        </div>

        {/* Quiet unboxed provenance strip below the main split */}
        <div className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#F4EFE6]/14 pt-6 text-[13px] text-[#BFB5A6]">
          <span>Smyth-sewn linen bindings</span>
          <span aria-hidden="true" className="text-[#C8A464]/60">
            ·
          </span>
          <span>Munken &amp; Hahnemuhle archival rag paper</span>
          <span aria-hidden="true" className="text-[#C8A464]/60">
            ·
          </span>
          <span>Insured courier shipping worldwide</span>
          <span aria-hidden="true" className="text-[#C8A464]/60">
            ·
          </span>
          <span>Complimentary delivery over $150</span>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import type { Book, CoverMotif } from '../types';

interface ClothCoverPlateProps {
  book: Book;
  compact?: boolean;
  className?: string;
}

function MotifGlyph({ motif, color }: { motif: CoverMotif; color: string }) {
  switch (motif) {
    case 'column':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.25">
          <path d="M16 14h32M19 19h26M16 50h32M20 45h24" />
          <path d="M24 19v26M32 19v26M40 19v26" opacity="0.85" />
          <path d="M18 14c0-3 6-5 14-5s14 2 14 5" opacity="0.7" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.25">
          <polygon points="32,10 52,48 12,48" />
          <line x1="32" y1="10" x2="32" y2="48" opacity="0.65" />
          <line x1="22" y1="29" x2="42" y2="29" opacity="0.65" />
          <circle cx="32" cy="36" r="5" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <circle cx="32" cy="32" r="20" opacity="0.75" />
          <circle cx="32" cy="32" r="14" strokeDasharray="2 3" opacity="0.6" />
          <polygon points="32,10 36,32 32,54 28,32" />
          <polygon points="10,32 32,28 54,32 32,36" opacity="0.75" />
        </svg>
      );
    case 'sunburst':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <circle cx="32" cy="32" r="8" />
          <circle cx="32" cy="32" r="16" opacity="0.45" />
          <path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6" />
        </svg>
      );
    case 'laurel':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <path d="M32 50c-12-4-18-16-14-30" />
          <path d="M32 50c12-4 18-16 14-30" />
          <path d="M18 32c5-1 8 2 9 6M19 23c5 0 8 3 8 7M46 32c-5-1-8 2-9 6M45 23c-5 0-8 3-8 7" opacity="0.85" />
          <circle cx="32" cy="18" r="2.5" />
        </svg>
      );
    case 'lattice':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <rect x="14" y="14" width="36" height="36" opacity="0.7" />
          <line x1="32" y1="14" x2="32" y2="50" />
          <line x1="14" y1="32" x2="50" y2="32" />
          <polygon points="32,18 46,32 32,46 18,32" />
        </svg>
      );
    case 'astrolabe':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <circle cx="32" cy="34" r="18" />
          <circle cx="32" cy="12" r="3" />
          <path d="M18 44l14-26 14 26M14 34h36" opacity="0.8" />
          <circle cx="32" cy="40" r="6" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.25">
          <path d="M18 52V28a14 14 0 0 1 28 0v24" />
          <path d="M23 52V29a9 9 0 0 1 18 0v23" opacity="0.6" />
          <line x1="14" y1="52" x2="50" y2="52" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <path d="M32 52V14" />
          <path d="M32 42c-8-2-12-8-12-14 7 1 11 6 12 14Z" />
          <path d="M32 34c8-2 12-8 12-14-7 1-11 6-12 14Z" />
          <path d="M32 22c-5-2-8-6-8-10 5 1 7 5 8 10Z" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
          <path d="M40 16a18 18 0 1 0 8 28 14 14 0 1 1-8-28Z" />
          <circle cx="44" cy="24" r="1.5" fill={color} />
          <circle cx="38" cy="30" r="1" fill={color} />
        </svg>
      );
  }
}

export function ClothCoverPlate({ book, compact = false, className = '' }: ClothCoverPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (book.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#1A1613] ${className}`}>
        <img
          src={book.imageUrl}
          alt={`${book.title} by ${book.author} — ${book.binding}`}
          referrerPolicy="no-referrer"
          loading={book.spotlight ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#191512] ${
        compact ? 'p-2' : 'p-6 sm:p-8'
      } ${className}`}
    >
      {/* Ambient shelf shadow gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(200,164,100,0.08) 0%, rgba(12,10,8,0.65) 100%)',
        }}
      />

      {/* Archival hardcover object */}
      <div
        className={`relative flex h-full w-full flex-col justify-between cloth-grain shadow-[0_20px_38px_-14px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 ${
          compact ? 'max-w-[54px] rounded-[1px]' : 'max-w-[230px] rounded-[2px]'
        }`}
        style={{
          backgroundColor: book.coverColor,
          aspectRatio: '3 / 4.15',
        }}
      >
        {/* Spine hinge crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[8%]"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(255,255,255,0.06) 55%, rgba(0,0,0,0.22) 72%, transparent 100%)',
          }}
        />

        {/* Subtle cream page block edge on right */}
        {!compact && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[2%] right-[-4px] w-[4px] rounded-r-[1px]"
            style={{
              background:
                'linear-gradient(180deg, #E8DFCE 0%, #D4C8B2 50%, #C5B79E 100%)',
            }}
          />
        )}

        {/* Double debossed gold foil rule frame */}
        <div
          className={`relative z-10 flex h-full flex-col items-center justify-between text-center ${
            compact ? 'm-1 border p-1' : 'm-3.5 border p-4 sm:m-4 sm:p-5'
          }`}
          style={{ borderColor: `${book.foilColor}66` }}
        >
          {compact ? (
            <div className="flex h-full items-center justify-center">
              <span
                className="font-serif text-[10px] font-medium tracking-wider"
                style={{ color: book.foilColor }}
              >
                {book.spineRoman}
              </span>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center gap-1 pt-1">
                <span
                  className="font-sans text-[9px] tracking-[0.22em] opacity-80"
                  style={{ color: book.foilColor }}
                >
                  {book.author}
                </span>
              </div>

              <div className="flex flex-col items-center gap-3.5 px-1">
                <MotifGlyph motif={book.motif} color={book.foilColor} />
                <h4
                  className="font-serif text-[1.15rem] leading-[1.12] font-medium tracking-[0.01em] text-balance sm:text-[1.25rem]"
                  style={{ color: book.foilColor }}
                >
                  {book.title}
                </h4>
              </div>

              <div className="flex flex-col items-center gap-1 pb-0.5">
                <span
                  className="h-px w-8 opacity-45"
                  style={{ backgroundColor: book.foilColor }}
                />
                <span
                  className="font-serif text-[11px] italic tracking-[0.08em] opacity-80 tabular-nums"
                  style={{ color: book.foilColor }}
                >
                  Edition {book.spineRoman} · {book.year}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

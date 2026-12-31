import { useEffect, useState } from 'react';
import { Bookmark, Check, Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../data/books';
import type { Book, EditionFormat } from '../types';
import { ClothCoverPlate } from './ClothCoverPlate';

interface BookDetailModalProps {
  book: Book | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (bookId: string) => void;
  onAddToBag: (book: Book, format: EditionFormat, quantity: number) => void;
}

type DetailTab = 'synopsis' | 'excerpt' | 'contents' | 'specs';

export function BookDetailModal({
  book,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToBag,
}: BookDetailModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<EditionFormat>('Cloth Hardcover');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('synopsis');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!book) return;
    setSelectedFormat(book.editions[0].format);
    setQuantity(1);
    setActiveTab('synopsis');
    setJustAdded(false);
  }, [book]);

  useEffect(() => {
    if (!book) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [book, onClose]);

  if (!book) return null;

  const currentEdition =
    book.editions.find((e) => e.format === selectedFormat) ?? book.editions[0];

  const handleAdd = () => {
    onAddToBag(book, currentEdition.format, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const tabs: Array<{ id: DetailTab; label: string }> = [
    { id: 'synopsis', label: 'Synopsis' },
    { id: 'excerpt', label: 'Read Excerpt' },
    { id: 'contents', label: 'Contents' },
    { id: 'specs', label: 'Specifications' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0806]/82 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#F4EFE6]/14 bg-[#161310] shadow-2xl lg:flex-row">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close book preview"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#F4EFE6]/18 bg-[#12100E]/90 text-[#F4EFE6] transition-colors hover:border-[#C8A464] hover:text-[#D7B87E]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Cover visual panel */}
        <div className="relative flex shrink-0 items-center justify-center border-b border-[#F4EFE6]/10 bg-[#12100E] lg:w-[42%] lg:border-r lg:border-b-0">
          <ClothCoverPlate
            book={book}
            className="aspect-[3/4] w-full max-h-[340px] lg:h-full lg:max-h-none lg:aspect-auto"
          />
        </div>

        {/* Right: Contiguous Purchase Module & Editorial Preview */}
        <div className="drawer-scroll flex-1 overflow-y-auto p-6 sm:p-8 lg:p-10">
          <p className="pr-10 text-[12.5px] tracking-[0.04em] text-[#C8A464]">
            {book.category}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{book.year}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {book.editionNote}
          </p>

          <h2
            id="book-detail-title"
            className="mt-2 pr-10 font-serif text-[clamp(2rem,3vw,2.75rem)] leading-[1.08] font-medium text-[#F4EFE6]"
          >
            {book.title}
          </h2>
          <p className="mt-1.5 font-serif text-[1.15rem] italic text-[#BFB5A6]">
            {book.author} — {book.subtitle}
          </p>

          {/* Price & stock line */}
          <div className="mt-6 flex items-baseline justify-between gap-4 border-y border-[#F4EFE6]/10 py-4">
            <div className="flex items-baseline gap-3">
              <span className="text-[1.75rem] font-semibold text-[#F4EFE6] tabular-nums">
                {formatCurrency(currentEdition.price)}
              </span>
              <span className="text-[13px] text-[#A99E90]">{currentEdition.format}</span>
            </div>
            <span className="text-[12.5px] text-[#D7B87E] tabular-nums">
              {currentEdition.stock} in reserve
            </span>
          </div>

          {/* Edition format selector */}
          <fieldset className="mt-5">
            <legend className="text-[12.5px] font-medium text-[#BFB5A6]">Select Binding</legend>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {book.editions.map((edition) => {
                const active = edition.format === selectedFormat;
                return (
                  <button
                    key={edition.format}
                    type="button"
                    onClick={() => {
                      setSelectedFormat(edition.format);
                      setQuantity((q) => Math.min(q, edition.stock));
                    }}
                    className={`cursor-pointer rounded-sm border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#C8A464] bg-[#C8A464]/12 text-[#F4EFE6]'
                        : 'border-[#F4EFE6]/14 bg-[#12100E] text-[#C7BDB0] hover:border-[#F4EFE6]/32'
                    }`}
                  >
                    <span className="block text-[13px] font-medium leading-tight">
                      {edition.format}
                    </span>
                    <span className="mt-1 block text-[13px] text-[#D7B87E] tabular-nums">
                      {formatCurrency(edition.price)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[12.5px] text-[#9A8F80]">{currentEdition.note}</p>
          </fieldset>

          {/* Quantity + Primary Buy CTA + Save */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-sm border border-[#F4EFE6]/18 bg-[#12100E]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 cursor-pointer items-center justify-center text-[#E8E0D2] transition-colors hover:text-[#D7B87E]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-[14px] font-medium text-[#F4EFE6] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(currentEdition.stock, q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 cursor-pointer items-center justify-center text-[#E8E0D2] transition-colors hover:text-[#D7B87E]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#C8A464] px-6 py-3 text-[14px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] min-h-[44px] whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span className="tabular-nums">
                  Add to Bag · {formatCurrency(currentEdition.price * quantity)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(book.id)}
              aria-label={isSaved ? 'Remove from saved books' : 'Save book for later'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border transition-colors ${
                isSaved
                  ? 'border-[#C8A464] bg-[#C8A464]/12 text-[#D7B87E]'
                  : 'border-[#F4EFE6]/18 bg-[#12100E] text-[#E8E0D2] hover:border-[#C8A464]/60'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Tabbed Preview Area */}
          <div className="mt-8 border-t border-[#F4EFE6]/10 pt-6">
            <div
              role="tablist"
              aria-label="Edition details"
              className="flex flex-wrap gap-5 border-b border-[#F4EFE6]/10"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer border-b-2 pb-3 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#C8A464] text-[#F4EFE6]'
                        : 'border-transparent text-[#9A8F80] hover:text-[#E8E0D2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-5 text-[14.5px] leading-[1.72] text-[#D2C9BC]">
              {activeTab === 'synopsis' && <p>{book.synopsis}</p>}

              {activeTab === 'excerpt' && (
                <div className="space-y-4">
                  <p className="text-[12.5px] tracking-[0.04em] text-[#C8A464]">
                    {book.excerpt.chapter}
                  </p>
                  {book.excerpt.paragraphs.map((para, i) => (
                    <p key={i} className="font-serif text-[1.15rem] leading-[1.68] text-[#EDE6DA]">
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {activeTab === 'contents' && (
                <ol className="space-y-2.5">
                  {book.tableOfContents.map((entry, idx) => (
                    <li
                      key={entry}
                      className="flex items-baseline justify-between gap-4 border-b border-[#F4EFE6]/6 pb-2 text-[#E8E0D2]"
                    >
                      <span>{entry}</span>
                      <span className="text-[12px] text-[#9A8F80] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {activeTab === 'specs' && (
                <dl className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2 text-[13.5px]">
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">ISBN</dt>
                    <dd className="mt-0.5 text-[#F4EFE6] tabular-nums">{book.isbn}</dd>
                  </div>
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">Extent</dt>
                    <dd className="mt-0.5 text-[#F4EFE6] tabular-nums">{book.pages} pages</dd>
                  </div>
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">Trim Size</dt>
                    <dd className="mt-0.5 text-[#F4EFE6] tabular-nums">{book.dimensions}</dd>
                  </div>
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">Paper Stock</dt>
                    <dd className="mt-0.5 text-[#F4EFE6]">{book.paper}</dd>
                  </div>
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">Binding</dt>
                    <dd className="mt-0.5 text-[#F4EFE6]">{book.binding}</dd>
                  </div>
                  <div className="border-b border-[#F4EFE6]/8 pb-2.5">
                    <dt className="text-[12px] text-[#9A8F80]">Provenance</dt>
                    <dd className="mt-0.5 text-[#F4EFE6]">{book.origin}</dd>
                  </div>
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from 'react';
import { ArrowRight, Bookmark, Check, Search, X } from 'lucide-react';
import { BOOK_CATEGORIES, formatCurrency, getStartingPrice } from '../data/books';
import type { Book, BookCategory, EditionFormat, SortOption } from '../types';
import { ClothCoverPlate } from './ClothCoverPlate';

interface CatalogSectionProps {
  books: Book[];
  wishlist: string[];
  activeCategory: BookCategory;
  searchQuery: string;
  sortBy: SortOption;
  showSavedOnly: boolean;
  recentlyAddedId: string | null;
  onCategoryChange: (cat: BookCategory) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleSavedOnly: () => void;
  onToggleWishlist: (bookId: string) => void;
  onSelectBook: (book: Book) => void;
  onQuickAdd: (book: Book, format: EditionFormat) => void;
}

export function CatalogSection({
  books,
  wishlist,
  activeCategory,
  searchQuery,
  sortBy,
  showSavedOnly,
  recentlyAddedId,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onToggleSavedOnly,
  onToggleWishlist,
  onSelectBook,
  onQuickAdd,
}: CatalogSectionProps) {
  const spotlightBook = useMemo(() => books.find((b) => b.spotlight) ?? books[0], [books]);
  const featuredTrio = useMemo(
    () => books.filter((b) => b.featured && b.id !== spotlightBook.id).slice(0, 3),
    [books, spotlightBook]
  );

  const archiveBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = books.filter((book) => {
      if (showSavedOnly && !wishlist.includes(book.id)) return false;
      if (activeCategory !== 'All Volumes' && book.category !== activeCategory) return false;
      if (!query) return true;
      return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.isbn.toLowerCase().includes(query)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
        break;
      case 'price-desc':
        sorted.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
        break;
      case 'newest':
        sorted.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [books, wishlist, activeCategory, searchQuery, sortBy, showSavedOnly]);

  const clearFilters = () => {
    onCategoryChange('All Volumes');
    onSearchChange('');
    if (showSavedOnly) onToggleSavedOnly();
    onSortChange('curated');
  };

  const renderBookCard = (book: Book, useClothOnly = false) => {
    const startingPrice = getStartingPrice(book);
    const isSaved = wishlist.includes(book.id);
    const isAdded = recentlyAddedId === `${book.id}-Cloth Hardcover`;
    const cardBook = useClothOnly ? { ...book, imageUrl: undefined } : book;

    return (
      <article
        key={book.id}
        className="group flex flex-col justify-between bg-[#1A1613] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 border border-[#F4EFE6]/8"
      >
        {/* Cover art container with uniform 3:4 aspect ratio */}
        <div className="relative">
          <button
            type="button"
            onClick={() => onSelectBook(book)}
            aria-label={`Inspect ${book.title} by ${book.author}`}
            className="block w-full cursor-pointer overflow-hidden text-left"
          >
            <ClothCoverPlate book={cardBook} className="aspect-[3/4] w-full" />
          </button>

          <button
            type="button"
            onClick={() => onToggleWishlist(book.id)}
            aria-label={isSaved ? `Remove ${book.title} from saved list` : `Save ${book.title}`}
            className={`absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border transition-colors ${
              isSaved
                ? 'border-[#C8A464] bg-[#12100E]/90 text-[#D7B87E]'
                : 'border-[#F4EFE6]/20 bg-[#12100E]/75 text-[#E8E0D2] hover:border-[#C8A464]/60 hover:text-[#D7B87E]'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Clean unboxed editorial metadata with uniform alignment */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-[12px] tracking-[0.04em] text-[#A99E90]">
              {book.category}
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{book.year}</span>
            </p>

            <button
              type="button"
              onClick={() => onSelectBook(book)}
              className="mt-1.5 block cursor-pointer text-left"
            >
              <h3 className="font-serif text-[1.45rem] leading-[1.18] font-medium text-[#F4EFE6] transition-colors group-hover:text-[#D7B87E]">
                {book.title}
              </h3>
            </button>

            <p className="mt-1 text-[14px] text-[#BFB5A6]">{book.author}</p>
            <p className="mt-2.5 text-[12.5px] text-[#9A8F80]">{book.editionNote}</p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#F4EFE6]/10 pt-4">
            <div>
              <span className="block text-[11px] text-[#9A8F80]">From</span>
              <span className="text-[16px] font-semibold text-[#F4EFE6] tabular-nums">
                {formatCurrency(startingPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onQuickAdd(book, 'Cloth Hardcover')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                isAdded
                  ? 'border-[#C8A464] bg-[#C8A464] text-[#12100E]'
                  : 'border-[#F4EFE6]/20 text-[#F4EFE6] hover:border-[#C8A464] hover:bg-[#C8A464]/10 hover:text-[#D7B87E]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add to Bag</span>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      {/* Featured Flagship Editions */}
      <section id="catalog" className="border-b border-[#F4EFE6]/10 bg-[#12100E] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#F4EFE6]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[#C8A464]">Seasonal Curation</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-medium text-[#F4EFE6]">
                Featured Editions
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-[1.6] text-[#A99E90]">
              Photographed from our Edinburgh pressroom. Select any volume to inspect binding
              options, excerpts, and collector slipcases.
            </p>
          </div>

          {/* Spotlight Edition Split (uses items-stretch for balanced height) */}
          <div className="mb-10 grid grid-cols-1 items-stretch gap-0 border border-[#F4EFE6]/10 bg-[#1A1613] lg:grid-cols-12">
            <button
              type="button"
              onClick={() => onSelectBook(spotlightBook)}
              className="group relative block cursor-pointer overflow-hidden text-left lg:col-span-5"
              aria-label={`Read more about ${spotlightBook.title}`}
            >
              <ClothCoverPlate
                book={spotlightBook}
                className="aspect-[3/4] w-full lg:h-full lg:aspect-auto"
              />
            </button>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <p className="text-[12.5px] tracking-[0.05em] text-[#D7B87E]">
                  Editor’s Selection · {spotlightBook.editionNote}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectBook(spotlightBook)}
                  className="mt-3 block cursor-pointer text-left"
                >
                  <h3 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] font-medium text-[#F4EFE6] transition-colors hover:text-[#D7B87E]">
                    {spotlightBook.title}
                  </h3>
                </button>

                <p className="mt-2 font-serif text-[1.25rem] italic text-[#BFB5A6]">
                  {spotlightBook.author}
                </p>

                <p className="mt-6 max-w-xl text-[15.5px] leading-[1.72] text-[#D2C9BC]">
                  {spotlightBook.synopsis}
                </p>

                <blockquote className="mt-7 border-t border-[#F4EFE6]/10 pt-6 font-serif text-[1.15rem] leading-[1.55] italic text-[#E8E0D2]/90">
                  “{spotlightBook.excerpt.paragraphs[0]}”
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] text-[#A99E90]">
                  <span>{spotlightBook.pages} pages</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightBook.paper}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">ISBN {spotlightBook.isbn}</span>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-[#F4EFE6]/10 pt-6">
                <div>
                  <span className="block text-[11.5px] text-[#9A8F80]">
                    Cloth Hardcover · Signed Slipcase · Leather
                  </span>
                  <span className="text-[1.4rem] font-semibold text-[#F4EFE6] tabular-nums">
                    From {formatCurrency(getStartingPrice(spotlightBook))}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(spotlightBook, 'Cloth Hardcover')}
                    className="cursor-pointer rounded-sm bg-[#C8A464] px-5 py-2.5 text-[13.5px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    {recentlyAddedId === `${spotlightBook.id}-Cloth Hardcover`
                      ? 'Added to Bag'
                      : 'Add Hardcover to Bag'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectBook(spotlightBook)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#F4EFE6]/20 px-4 py-2.5 text-[13.5px] font-medium text-[#F4EFE6] transition-colors hover:border-[#C8A464] hover:text-[#D7B87E] whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <span>Preview Edition</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Uniform 3-column Featured Row (Studio-photographed books) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featuredTrio.map((book) => renderBookCard(book))}
          </div>
        </div>
      </section>

      {/* Complete Searchable & Filterable Archive */}
      <section id="archive" className="border-b border-[#F4EFE6]/10 bg-[#161310] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[#C8A464]">The Backlist</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.1] font-medium text-[#F4EFE6]">
                Complete Press Archive
              </h2>
            </div>

            <p className="text-[13.5px] text-[#A99E90] tabular-nums">
              Showing {archiveBooks.length} of {books.length} volumes
            </p>
          </div>

          {/* Interactive Filter, Search, Saved & Sort Toolbar */}
          <div className="mb-10 flex flex-col gap-4 border-y border-[#F4EFE6]/10 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter books by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {BOOK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`cursor-pointer rounded-sm px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                      isActive
                        ? 'bg-[#C8A464] text-[#12100E]'
                        : 'text-[#BFB5A6] hover:bg-[#F4EFE6]/6 hover:text-[#F4EFE6]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A99E90]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Title, author, ISBN..."
                  aria-label="Search catalog"
                  className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] py-2 pr-8 pl-9 text-[13px] text-[#F4EFE6] placeholder:text-[#847A6E] focus:border-[#C8A464] focus:outline-none min-h-[38px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#A99E90] hover:text-[#F4EFE6]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onToggleSavedOnly}
                aria-pressed={showSavedOnly}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  showSavedOnly
                    ? 'border-[#C8A464] bg-[#C8A464]/15 text-[#D7B87E]'
                    : 'border-[#F4EFE6]/15 text-[#BFB5A6] hover:border-[#F4EFE6]/30 hover:text-[#F4EFE6]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={showSavedOnly ? 'currentColor' : 'none'} />
                <span className="tabular-nums">Saved ({wishlist.length})</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Sort catalog"
                className="cursor-pointer rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3 py-2 text-[13px] text-[#E8E0D2] focus:border-[#C8A464] focus:outline-none min-h-[38px]"
              >
                <option value="curated">Sort: Curated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Editions</option>
              </select>
            </div>
          </div>

          {archiveBooks.length === 0 ? (
            <div className="border border-[#F4EFE6]/10 bg-[#1A1613] px-6 py-16 text-center">
              <p className="font-serif text-[1.6rem] text-[#F4EFE6]">
                No volumes matched your current filter.
              </p>
              <p className="mt-2 text-[14px] text-[#A99E90]">
                Try clearing your search or switching back to all editions.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 cursor-pointer rounded-sm border border-[#C8A464] px-5 py-2.5 text-[13px] font-medium text-[#D7B87E] transition-colors hover:bg-[#C8A464] hover:text-[#12100E]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {archiveBooks.map((book) => renderBookCard(book, !book.imageUrl))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

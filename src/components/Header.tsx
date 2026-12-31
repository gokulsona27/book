import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenConsignment: () => void;
}

export function Header({ bagCount, onOpenBag, onOpenConsignment }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F4EFE6]/10 bg-[#12100E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[1.45rem] font-semibold tracking-[0.02em] text-[#F4EFE6] transition-colors hover:text-[#D7B87E] whitespace-nowrap shrink-0"
        >
          Alder &amp; Folio
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-[#BFB5A6]"
        >
          <a
            href="#catalog"
            className="underline-offset-8 transition-colors hover:text-[#F4EFE6] hover:underline whitespace-nowrap shrink-0"
          >
            Catalog
          </a>
          <a
            href="#archive"
            className="underline-offset-8 transition-colors hover:text-[#F4EFE6] hover:underline whitespace-nowrap shrink-0"
          >
            Archive
          </a>
          <a
            href="#bookbinding"
            className="underline-offset-8 transition-colors hover:text-[#F4EFE6] hover:underline whitespace-nowrap shrink-0"
          >
            Bookbinding
          </a>
          <button
            type="button"
            onClick={onOpenConsignment}
            className="cursor-pointer underline-offset-8 transition-colors hover:text-[#F4EFE6] hover:underline whitespace-nowrap shrink-0"
          >
            Sell Books
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag with ${bagCount} items`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#C8A464] px-4 py-2 text-[13px] font-semibold text-[#12100E] transition-colors duration-150 hover:bg-[#D7B87E] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {bagCount > 0 ? `Bag (${bagCount})` : 'Bag'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden cursor-pointer items-center justify-center rounded-sm border border-[#F4EFE6]/15 p-2 text-[#F4EFE6] transition-colors hover:border-[#C8A464]/50 min-h-[40px] min-w-[40px]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#F4EFE6]/10 bg-[#161310] px-6 py-4"
        >
          <div className="flex flex-col divide-y divide-[#F4EFE6]/8 text-[15px] text-[#E8E0D2]">
            <a
              href="#catalog"
              onClick={handleLinkClick}
              className="py-3 transition-colors hover:text-[#D7B87E]"
            >
              Catalog
            </a>
            <a
              href="#archive"
              onClick={handleLinkClick}
              className="py-3 transition-colors hover:text-[#D7B87E]"
            >
              Archive
            </a>
            <a
              href="#bookbinding"
              onClick={handleLinkClick}
              className="py-3 transition-colors hover:text-[#D7B87E]"
            >
              Bookbinding
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsignment();
              }}
              className="py-3 text-left transition-colors hover:text-[#D7B87E] cursor-pointer"
            >
              Sell Books
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

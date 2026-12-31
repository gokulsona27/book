import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BookDetailModal } from './components/BookDetailModal';
import { CatalogSection } from './components/CatalogSection';
import { ConsignmentDrawer } from './components/ConsignmentDrawer';
import { CraftSection } from './components/CraftSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ReadingRoomSection } from './components/ReadingRoomSection';
import { BOOKS } from './data/books';
import type {
  Book,
  BookCategory,
  CartItem,
  ConsignmentSubmission,
  EditionFormat,
  OrderRecord,
  SortOption,
} from './types';

const STORAGE_KEYS = {
  cart: 'alder_folio_cart_v1',
  wishlist: 'alder_folio_wishlist_v1',
  orders: 'alder_folio_orders_v1',
  consignments: 'alder_folio_consignments_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [consignments, setConsignments] = useState<ConsignmentSubmission[]>(() =>
    readStorage(STORAGE_KEYS.consignments, [])
  );

  // Filter & UI state
  const [activeCategory, setActiveCategory] = useState<BookCategory>('All Volumes');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  // Modal / Drawer states
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [consignmentOpen, setConsignmentOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.consignments, JSON.stringify(consignments));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [consignments]);

  // Lock background scroll while any overlay is open
  useEffect(() => {
    const hasOverlay = Boolean(selectedBook) || bagOpen || consignmentOpen;
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedBook, bagOpen, consignmentOpen]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (book: Book, format: EditionFormat, quantity = 1) => {
    const edition = book.editions.find((e) => e.format === format) ?? book.editions[0];
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.bookId === book.id && i.format === edition.format);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(edition.stock, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { bookId: book.id, format: edition.format, quantity }];
    });

    const key = `${book.id}-${edition.format}`;
    setRecentlyAddedId(key);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === key ? null : curr));
    }, 1600);
  };

  const handleUpdateQty = (bookId: string, format: EditionFormat, delta: number) => {
    const book = BOOKS.find((b) => b.id === bookId);
    const maxStock = book?.editions.find((e) => e.format === format)?.stock ?? 10;

    setCart((prev) =>
      prev
        .map((item) => {
          if (item.bookId !== bookId || item.format !== format) return item;
          const nextQty = Math.min(maxStock, item.quantity + delta);
          return nextQty <= 0 ? null : { ...item, quantity: nextQty };
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (bookId: string, format: EditionFormat) => {
    setCart((prev) => prev.filter((i) => !(i.bookId === bookId && i.format === format)));
  };

  const handleToggleWishlist = (bookId: string) => {
    setWishlist((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleAddConsignment = (submission: ConsignmentSubmission) => {
    setConsignments((prev) => [submission, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F4EFE6]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenConsignment={() => setConsignmentOpen(true)}
      />

      <main>
        <Hero onOpenConsignment={() => setConsignmentOpen(true)} />

        <CatalogSection
          books={BOOKS}
          wishlist={wishlist}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          showSavedOnly={showSavedOnly}
          recentlyAddedId={recentlyAddedId}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
          onToggleWishlist={handleToggleWishlist}
          onSelectBook={setSelectedBook}
          onQuickAdd={(book, format) => handleAddToBag(book, format, 1)}
        />

        <CraftSection />

        <ReadingRoomSection
          consignmentCount={consignments.length}
          onOpenConsignment={() => setConsignmentOpen(true)}
        />
      </main>

      <Footer
        onOpenConsignment={() => setConsignmentOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <BookDetailModal
        book={selectedBook}
        isSaved={selectedBook ? wishlist.includes(selectedBook.id) : false}
        onClose={() => setSelectedBook(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        books={BOOKS}
        items={cart}
        orders={orders}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />

      <ConsignmentDrawer
        open={consignmentOpen}
        submissions={consignments}
        onClose={() => setConsignmentOpen(false)}
        onSubmit={handleAddConsignment}
      />
    </div>
  );
}
